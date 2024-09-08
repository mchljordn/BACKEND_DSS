/*
    Latihan 1 - Pertemuan 1 - 23/08/2024
    Nama        : Michael Jordan Alfanius Sianipar
    NPM         : 140810230060
    Kelas       : B
    Deskripsi   : Mencari luas dan keliling persegi menggunakan fungsi
    Mata Kuliah : PBO
*/

#include <iostream>
using namespace std;

void input (float& pjg, float& lbr){
    cout << "Panjang    = "; cin >> pjg;
    cout << "Lebar      = "; cin >> lbr;
}

void output (float luas, float kel){
    cout << "Luas       = " << luas << endl;
    cout << "Keliling   = " << kel << endl;
}

float fLuas (float pjg, float lbr){
    float luas = pjg * lbr;
    return luas;
}

float fKel (float pjg, float lbr) {
    float kel = 2 * (pjg + lbr);
    return kel;
}

main(){
    float pjg,lbr;
    input(pjg,lbr);
    output(fLuas(pjg,lbr),fKel(pjg,lbr));
    return 0;
}