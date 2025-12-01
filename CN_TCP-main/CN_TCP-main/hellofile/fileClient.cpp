// CLIENT – Requests file and saves copy (Windows Version)

#include <iostream>
#include <fstream>
#include <winsock2.h>
#include <ws2tcpip.h>

#pragma comment(lib, "Ws2_32.lib")
using namespace std;

int main() {
    // Initialize Winsock
    WSADATA wsaData;
    if (WSAStartup(MAKEWORD(2, 2), &wsaData) != 0) {
        cout << "WSAStartup failed\n";
        return 1;
    }

    // Create socket
    SOCKET sock = socket(AF_INET, SOCK_STREAM, 0);
    if (sock == INVALID_SOCKET) {
        cout << "Socket creation failed\n";
        WSACleanup();
        return 1;
    }

    // Server address
    sockaddr_in serverAddr;
    memset(&serverAddr, 0, sizeof(serverAddr));
    serverAddr.sin_family = AF_INET;
    serverAddr.sin_port = htons(6000);

    // MinGW-friendly IPv4
    serverAddr.sin_addr.s_addr = inet_addr("127.0.0.1");

    // Connect to server
    if (connect(sock, (sockaddr*)&serverAddr, sizeof(serverAddr)) == SOCKET_ERROR) {
        cout << "Connection failed\n";
        closesocket(sock);
        WSACleanup();
        return 1;
    }

    cout << "Connected to server\n";

    // Ask for filename
    string filename;
    cout << "Enter filename: ";
    cin >> filename;

    // Send filename
    send(sock, filename.c_str(), filename.size(), 0);

    // Save incoming file as copy_<filename>
    ofstream out("copy_" + filename, ios::binary);
    if (!out) {
        cout << "File creation failed!\n";
        closesocket(sock);
        WSACleanup();
        return 1;
    }

    char buffer[1024];
    int n;

    // Receive file data
    while ((n = recv(sock, buffer, sizeof(buffer), 0)) > 0) {
        out.write(buffer, n);
    }

    cout << "Downloaded file saved as: copy_" << filename << endl;

    out.close();
    closesocket(sock);
    WSACleanup();

    return 0;
}
