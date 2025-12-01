#include <iostream>
#include <winsock2.h>
#include <ws2tcpip.h>
#include <cmath>
#include <cstring>

using namespace std;

int main() {
    WSADATA wsaData;
    if (WSAStartup(MAKEWORD(2,2), &wsaData) != 0) {
        cout << "WSAStartup failed" << endl;
        return 1;
    }

    SOCKET sockfd;
    sockaddr_in serverAddr, clientAddr;
    int clientLen;
    char buffer[1024];

    const double PI = 3.14159265;

    sockfd = socket(AF_INET, SOCK_DGRAM, 0);
    if (sockfd == INVALID_SOCKET) {
        cout << "Socket creation failed: " << WSAGetLastError() << endl;
        WSACleanup();
        return 1;
    }

    memset(&serverAddr, 0, sizeof(serverAddr));
    serverAddr.sin_family = AF_INET;
    serverAddr.sin_addr.s_addr = INADDR_ANY;
    serverAddr.sin_port = htons(6000);

    if (bind(sockfd, (sockaddr*)&serverAddr, sizeof(serverAddr)) == SOCKET_ERROR) {
        cout << "Bind failed: " << WSAGetLastError() << endl;
        closesocket(sockfd);
        WSACleanup();
        return 1;
    }

    cout << "UDP Trigonometry Server running on port 6000..." << endl;

    clientLen = sizeof(clientAddr);

    while (true) {
        int n = recvfrom(sockfd, buffer, sizeof(buffer)-1, 0,
                         (sockaddr*)&clientAddr, &clientLen);
        if (n == SOCKET_ERROR) {
            cout << "recvfrom failed: " << WSAGetLastError() << endl;
            break;
        }

        buffer[n] = '\0';
        cout << "Received: " << buffer << endl;

        char op[10];
        double angleDeg;
        if (sscanf(buffer, "%s %lf", op, &angleDeg) != 2) {
            const char *err = "Invalid format. Use: <sin|cos|tan> <angle_in_degrees>";
            sendto(sockfd, err, strlen(err), 0,
                   (sockaddr*)&clientAddr, clientLen);
            continue;
        }

        double angleRad = angleDeg * PI / 180.0;
        double result;
        bool ok = true;

        if (strcmp(op, "sin") == 0) result = sin(angleRad);
        else if (strcmp(op, "cos") == 0) result = cos(angleRad);
        else if (strcmp(op, "tan") == 0) result = tan(angleRad);
        else ok = false;

        char reply[1024];
        if (!ok) strcpy(reply, "Unknown operation. Use sin, cos or tan.");
        else snprintf(reply, sizeof(reply), "%s(%0.2f degrees) = %f", op, angleDeg, result);

        sendto(sockfd, reply, strlen(reply), 0,
               (sockaddr*)&clientAddr, clientLen);
        cout << "Sent: " << reply << endl;
    }

    closesocket(sockfd);
    WSACleanup();
    return 0;
}
