/*
    Program Mencari PBB
    Anggota Kelompok:
    1. Rivan        230016
    2. Rantizi      230038
    3. Kaindra      230050
    4. Michael      230060
*/

#include <iostream>

int main(){
    int m, n;
    std::cout << "PBB(m,n)\nm\t\t= ";
    std::cin >> m;
    std::cout << "n\t\t= ";
    std::cin >> n;
    int a = m;
    int b = n;
    while (n != 0) {
        int r = m % n;
        m = n;
        n = r; 
    }
    std::cout << "PBB(" << a << "," << b << ")\t= " << m;
} 