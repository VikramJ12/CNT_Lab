#include <iostream>
#include <winsock2.h>
#include <ws2tcpip.h>
#include <string>

using namespace std;

int main() {
    WSADATA wsaData;
    if (WSAStartup(MAKEWORD(2,2), &wsaData) != 0) {
        cout << "WSAStartup failed" << endl;
        return 1;
    }

    SOCKET sockfd;
    sockaddr_in serverAddr;
    char buffer[1024];

    sockfd = socket(AF_INET, SOCK_DGRAM, 0);
    if (sockfd == INVALID_SOCKET) {
        cout << "Socket creation failed: " << WSAGetLastError() << endl;
        WSACleanup();
        return 1;
    }

    memset(&serverAddr, 0, sizeof(serverAddr));
    serverAddr.sin_family = AF_INET;
    serverAddr.sin_port = htons(6000);
    serverAddr.sin_addr.s_addr = inet_addr("127.0.0.1");

    int serverLen = sizeof(serverAddr);

    string op;
    double angle;
    cout << "Enter operation (sin / cos / tan): ";
    cin >> op;
    cout << "Enter angle in degrees: ";
    cin >> angle;

    string msg = op + " " + to_string(angle);

    if (sendto(sockfd, msg.c_str(), msg.size(), 0,
               (sockaddr*)&serverAddr, serverLen) == SOCKET_ERROR) {
        cout << "sendto failed: " << WSAGetLastError() << endl;
        closesocket(sockfd);
        WSACleanup();
        return 1;
    }

    cout << "Request sent to server." << endl;

    int n = recvfrom(sockfd, buffer, sizeof(buffer) - 1, 0,
                     (sockaddr*)&serverAddr, &serverLen);
    if (n == SOCKET_ERROR) {
        cout << "recvfrom failed: " << WSAGetLastError() << endl;
        closesocket(sockfd);
        WSACleanup();
        return 1;
    }

    buffer[n] = '\0';
    cout << "Server result: " << buffer << endl;

    closesocket(sockfd);
    WSACleanup();
    return 0;
}
