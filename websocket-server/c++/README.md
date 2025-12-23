# Install

sudo apt install libwebsockets-dev

# Compile

g++ ws-server.cpp -o ws-server     $(pkg-config --cflags --libs libwebsockets)
