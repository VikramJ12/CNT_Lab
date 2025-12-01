#include <iostream>
#include <winsock2.h>
#include <ws2tcpip.h>

using namespace std;

int main() {
    WSADATA wsaData;
    if (WSAStartup(MAKEWORD(2,2), &wsaData) != 0) {
        cout << "WSAStartup failed" << endl;
        return 1;
    }

    int sockfd;
    sockaddr_in serverAddr, clientAddr;
    int clientLen;
    char buffer[1024];

    sockfd = socket(AF_INET, SOCK_DGRAM, 0);
    if (sockfd == INVALID_SOCKET) {
        cout << "Socket creation failed: " << WSAGetLastError() << endl;
        WSACleanup();
        return 1;
    }

    memset(&serverAddr, 0, sizeof(serverAddr));
    serverAddr.sin_family = AF_INET;
    serverAddr.sin_addr.s_addr = INADDR_ANY;
    serverAddr.sin_port = htons(5000);

    if (bind(sockfd, (sockaddr*)&serverAddr, sizeof(serverAddr)) == SOCKET_ERROR) {
        cout << "Bind failed: " << WSAGetLastError() << endl;
        closesocket(sockfd);
        WSACleanup();
        return 1;
    }

    cout << "UDP Hello Server is waiting on port 5000..." << endl;

    clientLen = sizeof(clientAddr);
    int n = recvfrom(sockfd, buffer, sizeof(buffer) - 1, 0,
                     (sockaddr*)&clientAddr, &clientLen);
    if (n == SOCKET_ERROR) {
        cout << "recvfrom failed: " << WSAGetLastError() << endl;
        closesocket(sockfd);
        WSACleanup();
        return 1;
    }

    buffer[n] = '\0';
    cout << "Client says: " << buffer << endl;

    const char *reply = "Hello from server!";
    sendto(sockfd, reply, strlen(reply), 0, (sockaddr*)&clientAddr, clientLen);
    cout << "Reply sent to client." << endl;

    closesocket(sockfd);
    WSACleanup();
    return 0;
}
