const port = process.env.PORT || '8000';
const codespaceName = process.env.CODESPACE_NAME;
const codespaceHost = process.env.CODESPACE_HOST; // optional full host override

let apiUrl: string;

if (codespaceHost) {
  // Allow an explicit host like "my-codespace-8000.app.github.dev"
  apiUrl = `https://${codespaceHost}`;
} else if (codespaceName) {
  // Construct the typical Codespaces preview host using the configured port
  apiUrl = `https://${codespaceName}-${port}.app.github.dev`;
} else {
  apiUrl = `http://localhost:${port}`;
}

export default apiUrl;
