const { createServer } = require('http');
const { parse } = require('url');
const next = require('next');

// 从环境变量或IIS配置中获取端口
const port = process.env.PORT || process.env.IISNODE_PORT || 3000;
const dev = process.env.NODE_ENV !== 'production';

console.log('Starting UDI System...');
console.log('Environment:', process.env.NODE_ENV || 'development');
console.log('Port:', port);
console.log('Directory:', __dirname);

// 配置Next.js应用
const app = next({
    dev: false, // IIS部署时总是使用生产模式
    dir: __dirname,
    conf: {
        distDir: '.next-prod',
    },
});

const handle = app.getRequestHandler();

app.prepare()
    .then(() => {
        createServer(async (req, res) => {
            try {
                // 解析URL
                const parsedUrl = parse(req.url, true);

                // 处理请求
                await handle(req, res, parsedUrl);
            } catch (err) {
                console.error('处理请求时发生错误:', req.url, err);
                res.statusCode = 500;
                res.end('内部服务器错误');
            }
        })
            .once('error', (err) => {
                console.error('服务器启动错误:', err);
                process.exit(1);
            })
            .listen(port, () => {
                console.log(`> UDI系统已启动 http://localhost:${port}`);
                console.log('> 准备接收请求...');
            });
    })
    .catch((ex) => {
        console.error('应用准备失败:', ex.stack);
        process.exit(1);
    });

// 优雅关闭
process.on('SIGTERM', () => {
    console.log('收到SIGTERM信号，正在关闭服务器...');
    process.exit(0);
});

process.on('SIGINT', () => {
    console.log('收到SIGINT信号，正在关闭服务器...');
    process.exit(0);
});
