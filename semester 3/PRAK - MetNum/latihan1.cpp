#include <iostream>

using namespace std;

double sineTaylor(double x, double tol) {
    double sum = 0.0;
    double term = x;
    int n = 1;

    while (term > tol || term < -tol) {
        sum += term;
        n += 2;
        term = -term * x * x / (n * (n - 1)); 
    }

    return sum;
}

int main() {
    double x = 1.0471975511965976;
    double tolerance = 1e-6;

    double result = sineTaylor(x, tolerance);
    
    cout << "Nilai sin(60) menggunakan deret Taylor: " << result << endl;

    return 0;
}