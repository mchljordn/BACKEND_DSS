package latihan;
import java.util.Scanner;

public class PersegiPanjang {
    public static void main(String args[]) {
        Scanner sc = new Scanner(System.in);
        float panjang = sc.nextFloat();
        float lebar = sc.nextFloat();
        
        float keliling = 2 * (panjang + lebar);
        float luas = panjang * lebar;
        float diagonal = 

        System.out.println(keliling);
        System.out.println(luas);

        sc.close();
    }
}
