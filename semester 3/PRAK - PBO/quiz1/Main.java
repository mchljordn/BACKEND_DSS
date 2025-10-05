public class Main {
    public static void main(String[] args) {
        PohonApel[] daftarPohonApel = new PohonApel[2];
        PohonMangga[] daftarPohonMangga = new PohonMangga[2];

        daftarPohonApel[0] = new PohonApel(50, 200, "Hijau");
        daftarPohonApel[1] = new PohonApel(70, 250, "Merah");

        daftarPohonApel[0].setJmlBuah(50);
        daftarPohonMangga[0] = new PohonMangga(0.6f, 600, "Manis");
        daftarPohonMangga[1] = new PohonMangga(1.2f, 1200, "Agak Asam");

        System.out.println("Daftar Pohon Apel:");
        for (PohonApel pohonApel : daftarPohonApel) {
            if (pohonApel != null) {
                System.out.println(pohonApel.describe());
                System.out.println(pohonApel.jmlDaun()); 
            }
        }

        System.out.println("\nDaftar Pohon Mangga:");
        for (PohonMangga pohonMangga : daftarPohonMangga) {
            if (pohonMangga != null) {
                System.out.println(pohonMangga.describe());
                System.out.println(pohonMangga.tinggiBerat(pohonMangga.getBeratBuahFloat(), pohonMangga.getTinggi())); 
          }
        }
    }
}
