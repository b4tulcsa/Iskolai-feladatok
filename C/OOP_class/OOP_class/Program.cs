
using System.Globalization;

Szemely p2 = new Szemely();

p2.Nev = "Nagy Péter";
p2.Eletkor = 32;

Szemely p1 = new Szemely();

Console.Write("Mi a név: ");
p1.Nev = Console.ReadLine();
Console.Write("Mi az életkor: ");
p1.Eletkor = int.Parse(Console.ReadLine());

Console.WriteLine($"Név: {p2.Nev}, Életkor: {p2.Eletkor}");
Console.WriteLine($"Név: {p1.Nev}, Életkor: {p1.Eletkor}");

