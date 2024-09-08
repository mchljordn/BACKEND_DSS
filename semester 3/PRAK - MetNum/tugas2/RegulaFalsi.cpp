#include <iostream>

using namespace std;

// f(x) = -6x^3 - 5x^2 + 3x + 2
// a = 0, b = 3
// iterasi 5

double f(double a){
    return (-6 * (a*a*a)) - (5 * (a*a)) + (3 * a) + 2;
}

void regulaFalsi(double b, double a, short iterasi){
    double c;
    for(short i = 0; i < iterasi; ++i){
        c = b - (f(b) * (b-a)) / (f(b) - f(a));

        cout << "iterasi ke-" << i + 1 
        << ":\nc \t= "  << c 
        << "\nf(a) \t= " << f(a)
        << "\nf(b) \t= " << f(b)
        << "\nf(c) \t= " << f(c) << "\n\n";
        
        if (f(a) * f(c) < 0) {
            b = c;  
        } else {
            a = c;  
        }
    }
    cout << "\nPerkiraan akar setelah 5 iterasi = " << c; 
}

int main(){
    double a = 0;
    double b = 3;
    short iterasi = 5;

    regulaFalsi(b,a,iterasi);
    return 0;
}