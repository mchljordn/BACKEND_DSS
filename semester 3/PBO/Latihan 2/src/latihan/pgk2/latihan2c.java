package latihan.pgk2;
import java.util.Scanner;

/**
 *
 * @author michaeljordana
 * program mmencari nilai terbesar
 * 140810230060
 */

public class latihan2c {
    public static void main(String[] args) {
        Scanner input = new Scanner(System.in);
        
        
        System.out.print("Number 1 = ");
        int num1 = input.nextInt();
        System.out.print("Number 2 = ");
        int num2 = input.nextInt();
        System.out.print("Number 3 = ");
        int num3 = input.nextInt();
        
        int max;
        
        if (num1 >= num2 && num1 >= num3 ) {
            max = num1;
        } else if (num2 >= num1 && num2 >= num3) {
            max = num2;
        } else {
            max = num3;
        }
        
        System.out.println("Nilai tertingginya adalah angka = " + max);
    }
}
