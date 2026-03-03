import { PrismaClient } from '@prisma/client';
import { Permissions } from '../../src/modules/rbac/domain/permissions';
import { RolePermissions } from '../../src/modules/rbac/domain/role-permissions';

const prisma = new PrismaClient();

async function main() {
  console.log('Seed limpa iniciada...');

  // 0️⃣ Limpar todas as RolePermissions, UserRoles, Roles e Permissions
  await prisma.rolePermission.deleteMany();
  await prisma.userRole.deleteMany();
  await prisma.role.deleteMany();
  await prisma.permission.deleteMany();

  console.log('Tabelas de roles, permissões e vínculos limpas.');

  // 1️⃣ Criar todas as permissões
  const allPermissions = Object.values(Permissions).flatMap((resource) =>
    Object.values(resource),
  );

  const createdPermissions = [];
  for (const permissionName of allPermissions) {
    const perm = await prisma.permission.create({
      data: { name: permissionName },
    });
    createdPermissions.push(perm);
  }

  console.log('Permissões criadas com sucesso!');

  // 2️⃣ Criar todas as roles e vincular permissões
  for (const [roleName, permissions] of Object.entries(RolePermissions)) {
    const role = await prisma.role.create({
      data: { name: roleName },
    });

    for (const permName of permissions) {
      const permission = createdPermissions.find((p) => p.name === permName);
      if (!permission) continue;

      await prisma.rolePermission.create({
        data: {
          roleId: role.id,
          permissionId: permission.id,
        },
      });
    }
  }

  console.log('Roles criadas e permissões vinculadas com sucesso!');
}

main()
  .catch((e) => console.error(e))
  .finally(() => prisma.$disconnect());
