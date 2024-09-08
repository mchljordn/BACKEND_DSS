/*
    Program Mencari Invers Modulo
    Anggota Kelompok:
    1. Rivan        230016
    2. Rantizi      230038
    3. Kaindra      230050
    4. Michael      230060
*/

#include <iostream>

int main()
{
    int number, modulus, temp = 1;
    std::cout << "Program Invers Modulo\n";
    std::cout << "Masukkan angka A: "; std::cin >> number;
    std::cout << "Masukkan angka M: "; std::cin >> modulus;
    int curr, divisor, remainder;
    curr = number;
    divisor = modulus;
    remainder = curr % divisor;

    while (remainder != 0) {
        curr = divisor;
        divisor = remainder;
        remainder = curr % divisor;
    }

    if (divisor != 1) {
        std::cout << "Angka tidak relatif prima";
        return 0;
    }

    float hasil = 0;

    for (int i = -25; i <= 25; i++) {
        hasil += 1 + modulus * i;
        hasil /= number;
        if (int(hasil) == hasil) {
            std::cout << hasil << " (mod " << modulus << ")" << std::endl;
        }
        hasil = 0;
    }
    return 0;
}
