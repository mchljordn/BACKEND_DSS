/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Main.java to edit this template
 */
package latihan.pkg2;
import java.util.Scanner;

/**
 *
 * @author michaeljordana
 * program menghitung ratarata
 * 140810230060
 */
public class Latihan2b {    

    /**
     * @param args the command line arguments
     */
    public static void main(String[] args) {
        Scanner input = new Scanner(System.in);
        
        
        System.out.print("Number 1 = ");
        int num1 = input.nextInt();
        System.out.print("Number 2 = ");
        int num2 = input.nextInt();
        System.out.print("Number 3 = ");
        int num3 = input.nextInt();
        
        float sum = (num1 + num2 + num3) / 3;
        System.out.println("Rata-rata = " + sum);       
    }
}
