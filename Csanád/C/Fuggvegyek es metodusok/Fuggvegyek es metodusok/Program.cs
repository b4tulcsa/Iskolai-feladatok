/*
using Microsoft.Win32.SafeHandles;

Console.WriteLine("Hello, World!");


double szm = double.Parse(Console.ReadLine());

Console.WriteLine($"{szm:F2}");



string szoveg = "Rolands bush";
string[] szavak = szoveg.Trim().Split(' ');

foreach (string szo in szavak)
{
    Console.WriteLine(szo);
}
*/
string szoveg = " Példa szöveg ";
Console.WriteLine(szoveg.Length); //14
Console.WriteLine(szoveg.ToUpper()); // PÉLDA SZÖVEG
Console.WriteLine(szoveg.ToLower()); // példa szöveg 
Console.WriteLine(szoveg.Trim()); //Példa szöveg
Console.WriteLine(szoveg.Replace("Példa", "Másik")); // Másik példa
Console.WriteLine(szoveg.Contains("szöveg")); // True
Console.WriteLine(szoveg.IndexOf("szöveg")); 

string[] szavak = szoveg.Trim().Split(' ');
string resz = szoveg.Substring(1, 5); // "Példa"
