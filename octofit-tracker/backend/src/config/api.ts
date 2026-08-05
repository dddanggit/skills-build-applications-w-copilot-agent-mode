const port = process.env.PORT || '8000';
const codespaceName = process.env.CODESPACE_NAME;

const apiUrl = codespaceName
  ? `https://${codespaceName}-8000.githubpreview.dev`
  : `http://localhost:${port}`;

export default apiUrl;
