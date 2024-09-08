/*
    Tugas 2
    Nama        : Michael Jordan Alfanius Sianipar
    NPM         : 140810230060
    Kelas       : B
    Deskripsi   : Diketahui a=53, b=19 (format 8 bit)
                    Tentukan hasil
                    a&b,
                    a|b,
                    a^b,
                    a<<2,
                    b>>1
    Mata Kuliah : PBO
*/

public class latihan3 {
    public static void main(String[] Args){
        int a = 53;
        int b = 19;
        
        System.out.println("a&b = " + (a&b));
        System.out.println("a|b = " + (a|b));
        System.out.println("a^b = " + (a^b));
        System.out.println("a<<2 = " + (a<<2));
        System.out.println("b>>1 = " + (b>>1));
    }
}