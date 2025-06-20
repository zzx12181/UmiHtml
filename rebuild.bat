@echo off
echo ========================================
echo Next.js IIS 完整部署脚本
echo ========================================

echo 1. 构建生产版本...
call npm run build

if %errorlevel% neq 0 (
    echo 构建失败！
    pause
    exit /b 1
)

echo 2. 清理旧部署文件...
if exist "iis-deployment" rmdir /s /q "iis-deployment"

echo 3. 创建部署文件夹...
mkdir "iis-deployment"

echo 4. 复制 standalone 构建文件...
xcopy ".next-prod\standalone\*" "iis-deployment\" /E /H /Y

echo 5. 复制源代码 app 目录...
xcopy "app" "iis-deployment\app\" /E /H /Y

echo 6. 复制源代码 lib 目录（如存在）...
if exist "lib" xcopy "lib" "iis-deployment\lib\" /E /H /Y

echo 7. 复制静态文件...
xcopy ".next-prod\static" "iis-deployment\.next-prod\static\" /E /H /Y

echo 8. 复制 public 文件...
xcopy "public\*" "iis-deployment\" /E /H /Y

echo 9. 复制配置文件...
copy "web.config" "iis-deployment\"
copy "next.config.mjs" "iis-deployment\"

echo 10. 复制 TypeScript 配置...
copy "tsconfig.json" "iis-deployment\"

echo ========================================
echo 部署文件准备完成！
echo 文件位于: iis-deployment 文件夹
echo ========================================
echo.
echo 重要提示: 将文件上传到 IIS 服务器后，请在服务器上执行以下命令:
echo.
echo cd C:\inetpub\umiweb
echo rmdir /s /q node_modules
echo npm install --production
echo.
echo 这将重新安装与服务器架构匹配的二进制文件
echo ========================================
pause 