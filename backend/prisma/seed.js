import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const products = [
  {
    name: "Wireless Mouse",
    sku: "MOU-1001",
    category: "Peripherals",
    unitPrice: 29.99,
    stock: 6,
    lowStockThreshold: 8,
  },
  {
    name: "USB-C Cable",
    sku: "CAB-2001",
    category: "Accessories",
    unitPrice: 12.5,
    stock: 4,
    lowStockThreshold: 10,
  },
  {
    name: "HDMI Adapter",
    sku: "ADA-3001",
    category: "Accessories",
    unitPrice: 24.99,
    stock: 9,
    lowStockThreshold: 12,
  },
  {
    name: "Laptop Stand",
    sku: "OFF-4001",
    category: "Office",
    unitPrice: 39.99,
    stock: 5,
    lowStockThreshold: 7,
  },
  {
    name: "Mechanical Keyboard",
    sku: "KEY-5001",
    category: "Peripherals",
    unitPrice: 89.99,
    stock: 21,
    lowStockThreshold: 6,
  },
];

const transactionOffsets = [
  [3, 6],
  [5, 4],
  [12, 9],
  [8, 5],
  [14, 21],
];

async function main() {
  await prisma.inventoryTransaction.deleteMany();
  await prisma.product.deleteMany();

  for (let index = 0; index < products.length; index += 1) {
    const product = products[index];
    const [initialStock, currentStock] = transactionOffsets[index];

    const createdProduct = await prisma.product.create({
      data: {
        ...product,
        stock: currentStock,
      },
    });

    await prisma.inventoryTransaction.create({
      data: {
        productId: createdProduct.id,
        type: "INCREASE",
        changeAmount: initialStock,
        previousStock: 0,
        newStock: initialStock,
        createdAt: new Date(Date.now() - (index + 5) * 60 * 60 * 1000),
      },
    });

    if (currentStock !== initialStock) {
      const type = currentStock > initialStock ? "INCREASE" : "DECREASE";
      const changeAmount = Math.abs(currentStock - initialStock);

      await prisma.inventoryTransaction.create({
        data: {
          productId: createdProduct.id,
          type,
          changeAmount,
          previousStock: initialStock,
          newStock: currentStock,
          createdAt: new Date(Date.now() - (index + 1) * 30 * 60 * 1000),
        },
      });
    }
  }

  console.log("Seed completed successfully.");
}

main()
  .catch((error) => {
    console.error("Seed failed.", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
