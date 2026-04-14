const { PrismaClient } = require("@prisma/client");

const prismaClient = new PrismaClient();

const main = async () => {
  try {
    const updatedRestaurant = await prismaClient.restaurant.update({
      where: {
        slug: "code-burguer",
      },
      data: {
        name: "Code Burguer",
        slug: "code-burguer",
        description: "Onde o código encontra o sabor. Burguers feitos para devs!",
        avatarImageUrl: "/code_burguer_logo_v2.png",
        coverImageUrl: "/code_burguer_cover_v2.png",
      },
    });
    console.log("Rebrand complete:", updatedRestaurant);
  } catch (error) {
    console.error("Error during rebrand:", error);
  } finally {
    await prismaClient.$disconnect();
  }
};

main();
