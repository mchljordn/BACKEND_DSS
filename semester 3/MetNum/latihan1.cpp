/*
    Program Metode Tabulasi
    Nama    : Michael Jordan Alfanius Sianipar
    NPM     : 140810230060
    Kelas B - Metode Numerik
*/

#include <iostream>
#include <cmath>  // untuk menggunakan fungsi matematika seperti pow

double f(double x) {
    return std::pow(x, 3) - 7 * x + 1;
}

void find_root_interval(double& x1, double& x2, double step) {
    double fx1, fx2;

    for (double x = x1; x <= x2; x += step) {
        fx1 = f(x - step);
        fx2 = f(x);

        if (fx1 * fx2 < 0) {
            x1 = x - step;
            x2 = x;
            std::cout << "Calon akar berada di antara " << x1 << " dan " << x2 << std::endl;
            return;
        }
    }
}

int main() {
    double x1 = 0.0, x2 = 1.0;
    double step = 0.1;

    std::cout << "Mencari akar dengan presisi hingga 10^-8" << std::endl;

    while (step >= 0.00000001) {
        std::cout << "Langkah: " << step << std::endl;
        find_root_interval(x1, x2, step);
        step /= 10.0;
    }

    // Cetak hasil akhir
    std::cout << "Akar persamaan terletak di antara " << x1 << " dan " << x2 << std::endl;
    std::cout << "Dengan ketelitian sekitar " << (x2 - x1) << std::endl;

    return 0;
}




    // f(x) = x^3 - 7x + 1, sehingga f(x) = 0
    // y = ax^2 + bx + c