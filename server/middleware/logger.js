// Simple request logger middleware
const logger = (req, res, next) => {
  const start = Date.now();
  
  res.on('finish', () => {
    const duration = Date.now() - start;
    const timestamp = new Date().toISOString();
    const statusColor = res.statusCode >= 400 ? '\x1b[31m' : '\x1b[32m';
    const reset = '\x1b[0m';
    
    console.log(
      `[${timestamp}] ${req.method} ${req.path} ${statusColor}${res.statusCode}${reset} - ${duration}ms`
    );
  });
  
  next();
};

module.exports = logger;

