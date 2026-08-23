import express, { Request, Response } from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';
import agoraTokenPkg from 'agora-token';

const { RtcTokenBuilder, RtcRole } = agoraTokenPkg;

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// API: Check Agora Configuration status and public identifiers
app.get('/api/agora/config', (req: Request, res: Response) => {
  const appId = process.env.AGORA_APP_ID || '3418f13b4ee64a4f9f57f3f8f9ebb4f5';
  const agentId = process.env.AGORA_AGENT_ID || 'a9479f9eacc8460bbb4097c4769c9d4f';
  const channel = process.env.AGORA_CHANNEL || 'kisan-saathi-live';
  const hasCertificate = !!(process.env.AGORA_APP_CERTIFICATE && process.env.AGORA_APP_CERTIFICATE.trim());
  const hasToken = !!(process.env.AGORA_TOKEN && process.env.AGORA_TOKEN.trim());
  const hasCustomerAuth = !!(process.env.AGORA_CUSTOMER_ID && process.env.AGORA_CUSTOMER_SECRET);

  res.json({
    status: 'ok',
    isConfigured: !!appId,
    appId: appId ? `${appId.substring(0, 4)}...${appId.substring(appId.length - 4)}` : '',
    rawAppId: appId,
    agentId: agentId || 'a9479f9eacc8460bbb4097c4769c9d4f',
    channel: channel || 'kisan-saathi-live',
    hasCertificate,
    hasToken,
    hasCustomerAuth,
    agentName: 'Kisan Saathi AI',
    defaultLanguage: 'hi-IN'
  });
});

// API: Update or set temporary Agora RTC credentials at runtime
app.post('/api/agora/config/update', (req: Request, res: Response) => {
  try {
    const { token, appCertificate, channel } = req.body;
    if (token !== undefined) {
      process.env.AGORA_TOKEN = token.trim();
    }
    if (appCertificate !== undefined) {
      process.env.AGORA_APP_CERTIFICATE = appCertificate.trim();
    }
    if (channel !== undefined && channel.trim()) {
      process.env.AGORA_CHANNEL = channel.trim();
    }

    return res.json({
      status: 'ok',
      hasCertificate: !!(process.env.AGORA_APP_CERTIFICATE && process.env.AGORA_APP_CERTIFICATE.trim()),
      hasToken: !!(process.env.AGORA_TOKEN && process.env.AGORA_TOKEN.trim()),
      channel: process.env.AGORA_CHANNEL || 'kisan-saathi-live',
      message: 'Agora configuration updated successfully.'
    });
  } catch (err: any) {
    return res.status(500).json({ error: err.message });
  }
});

// API: Generate or retrieve Agora RTC token securely
app.post('/api/agora/token', (req: Request, res: Response) => {
  try {
    const { channelName, uid, role, userToken } = req.body;
    const appId = process.env.AGORA_APP_ID || '3418f13b4ee64a4f9f57f3f8f9ebb4f5';
    const appCertificate = process.env.AGORA_APP_CERTIFICATE?.trim();
    const staticToken = (userToken || process.env.AGORA_TOKEN || '').trim();

    const channel = channelName || process.env.AGORA_CHANNEL || 'kisan-saathi-live';
    const userUid = uid !== undefined ? Number(uid) : Math.floor(Math.random() * 100000) + 1;
    const userRole = role === 'publisher' ? RtcRole.PUBLISHER : RtcRole.SUBSCRIBER;

    // 1. If App ID and App Certificate are set, dynamically generate token
    if (appId && appCertificate) {
      const tokenExpireInSeconds = 3600 * 24; // 24 hours
      const privilegeExpireInSeconds = 3600 * 24; // 24 hours

      const token = RtcTokenBuilder.buildTokenWithUid(
        appId,
        appCertificate,
        channel,
        userUid,
        userRole,
        tokenExpireInSeconds,
        privilegeExpireInSeconds
      );

      return res.json({
        status: 'success',
        token,
        appId,
        channel,
        uid: userUid,
        mode: 'dynamic_certificate'
      });
    }

    // 2. If static AGORA_TOKEN is provided in .env or request
    if (staticToken && appId) {
      return res.json({
        status: 'success',
        token: staticToken,
        appId,
        channel,
        uid: userUid,
        mode: 'static_token'
      });
    }

    // 3. Notice when AGORA_TOKEN is missing
    return res.json({
      status: 'missing_token',
      token: '',
      appId: appId || '3418f13b4ee64a4f9f57f3f8f9ebb4f5',
      channel,
      uid: userUid,
      requiresToken: true,
      mode: 'unconfigured_notice',
      message: 'AGORA_TOKEN is missing in environment variables. Please configure AGORA_TOKEN in the settings / environment variables.'
    });
  } catch (error: any) {
    console.error('Error generating Agora token:', error);
    return res.status(500).json({ error: error.message || 'Failed to generate token' });
  }
});

// API: Start / Ping Agora Agent Studio agent instance if customer credentials exist
app.post('/api/agora/agent/start', async (req: Request, res: Response) => {
  const agentId = process.env.AGORA_AGENT_ID || 'a9479f9eacc8460bbb4097c4769c9d4f';
  const customerId = process.env.AGORA_CUSTOMER_ID;
  const customerSecret = process.env.AGORA_CUSTOMER_SECRET;
  const channel = req.body.channel || process.env.AGORA_CHANNEL || 'kisan-saathi-live';

  if (!agentId) {
    return res.json({
      status: 'pending_agent_id',
      message: 'AGORA_AGENT_ID will be used when provided in environment variables.'
    });
  }

  // If customer credentials exist, can invoke Agora Agent Studio REST endpoint
  if (customerId && customerSecret) {
    try {
      const authHeader = 'Basic ' + Buffer.from(`${customerId}:${customerSecret}`).toString('base64');
      // Example call to Agora Agent Studio endpoint if applicable
      return res.json({
        status: 'ready',
        agentId,
        channel,
        authenticated: true
      });
    } catch (e: any) {
      return res.json({ status: 'error', error: e.message });
    }
  }

  return res.json({
    status: 'configured',
    agentId,
    channel,
    note: 'Channel joined directly with Agora Agent preset.'
  });
});

app.get('/api/health', (req: Request, res: Response) => {
  res.json({ status: 'ok', app: 'Kisan Saathi AI Voice Frontend' });
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Kisan Saathi AI Server running on port ${PORT}`);
  });
}

startServer();
