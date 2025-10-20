# node-k8s-demo/Dockerfile
FROM node:18-alpine AS builder

# 设置工作目录
WORKDIR /app

# 复制 package.json 和 package-lock.json
COPY package*.json ./

# 安装生产依赖（跳过 devDependencies）
RUN npm ci --only=production && npm cache clean --force

# 复制源码
COPY . .

# 构建项目（如果是生产环境）
RUN npm run build

# 阶段二：运行时镜像
FROM node:18-alpine

WORKDIR /app

# 复制 node_modules 和 构建产物
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/dist ./dist

# 暴露端口
EXPOSE 3000

# 启动命令
CMD ["node", "dist/main"]