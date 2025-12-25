#!/bin/bash

# 激活虚拟环境（如果存在）
if [ -d "venv" ]; then
    source venv/bin/activate
fi

# 运行FastAPI服务器
python main.py

