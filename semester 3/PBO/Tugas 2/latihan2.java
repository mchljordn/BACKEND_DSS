/*
    Tugas 2
    Nama        : Michael Jordan Alfanius Sianipar
    NPM         : 140810230060
    Kelas       : B
    Deskripsi   : Buatlah program untuk mencari luas,
                  keliling dan nilai diagonal persegi panjang
    Mata Kuliah : PBO
*/

import java.util.Scanner;
import java.lang.Math;

public class latihan2{
    public static void main(String[] args){
        Scanner sc = new Scanner(System.in);

        System.out.print("Masukkan panjang\t= ");
        int panjang = sc.nextInt();

        System.out.print("Masukkan lebar\t\t= ");
        int lebar = sc.nextInt();

        System.out.println("Keliling Persegi Panjang\t= " + 2 * (panjang + lebar));
        System.out.println("Luas Persegi Panjang\t\t= " + (panjang * lebar));
        System.out.println("Panjang Diagonal Persegi Panjang= " + Math.sqrt(Math.pow(panjang,2) + Math.pow(lebar,2)));

        sc.close();
    }
}