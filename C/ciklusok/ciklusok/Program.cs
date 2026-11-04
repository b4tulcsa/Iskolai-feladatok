int x = 1;
do
{
    Console.Write("Adj meg egy számot (0 a kilépéshez):");
    x = int.Parse(Console.ReadLine());
} while (x != 0);

Console.WriteLine("neuron activation");