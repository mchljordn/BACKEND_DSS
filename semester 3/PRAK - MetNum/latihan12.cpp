#include <iostream>
#include <cmath>

using namespace std;

double factorial(int n) {
    double fact = 1;
    for(int i = 1; i <= n; ++i) {
        fact *= i;
    }
    return fact;
}

double taylorSin(double x, double tolerance) {
    double term = x; 
    double sin_x = term; 
    int n = 1;

    while (fabs(term) >= tolerance) {
        term *= -1 * x * x / (2 * n * (2 * n + 1));
        sin_x += term;
        n++;
    }

    return sin_x;
}

int main() {
    double x = 60.0;
    double x_radian = x * M_PI / 180.0;
    double tolerance = 1e-6; 

    double result = taylorSin(x_radian, tolerance);

    cout << "Nilai sin(" << x << " derajat) menggunakan deret Taylor adalah: " << result << endl;

    return 0;
}
