import app from './app';
import apiUrl from './config/api';

const port = Number(process.env.PORT || 8000);
const codespaceName = process.env.CODESPACE_NAME;
const codespaceHost = process.env.CODESPACE_HOST;
const codespaceUrl = codespaceHost
  ? `https://${codespaceHost}`
  : codespaceName
  ? `https://${codespaceName}-${port}.app.github.dev`
  : undefined;

app.listen(port, () => {
  console.log(`OctoFit Tracker backend listening on port ${port}`);
  console.log(`Resolved API base URL: ${apiUrl}`);
  console.log(`CODESPACE_NAME: ${codespaceName ?? 'not set'}`);
  console.log(`Codespace URL: ${codespaceUrl ?? 'not detected'}`);
});
