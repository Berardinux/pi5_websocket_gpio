#include <libwebsockets.h>
#include <string.h>
#include <stdio.h>
#include <stdlib.h>
#include <string>

static int ws_callback(struct lws *wsi, enum lws_callback_reasons reason, void *user, void *in, size_t len) {
    switch(reason) {
        case LWS_CALLBACK_ESTABLISHED:
            printf("Client connected\n");
            break;

        case LWS_CALLBACK_RECEIVE: {
            std::string msg((char *)in, len);
            printf("Received: %s\n", msg.c_str());

            if (msg.find("\"cmd\":\"on\"") != std::string::npos) {
                printf("ON command received\n");
                system("./c++-gpio/led on");
            }
            else if (msg.find("\"cmd\":\"off\"") != std::string::npos) {
                printf("OFF command received\n");
                system("./c++-gpio/led off");
            }

            break;
        }

        case LWS_CALLBACK_CLOSED:
            printf("Client disconnected\n");
            break;

        default:
            break;
    
    }

    return 0;

}

static struct lws_protocols protocols[] = {{"ws-protocol", ws_callback, 0, 1024,}, {NULL, NULL, 0, 0}};

int main() {
    struct lws_context_creation_info info;
    memset(&info, 0, sizeof(info));

    info.port = 8080;
    info.protocols = protocols;

    struct lws_context *context = lws_create_context(&info);

    if (!context) {
        fprintf(stderr, "Failed to create context\n");
        return 1;
    }

    printf("WebSocket server listening on port 8080\n");

    while (1) {
        lws_service(context, 0);
    }

    lws_context_destroy(context);
    return 0;
}
