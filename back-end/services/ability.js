// services/ability.js
const { AbilityBuilder, createMongoAbility } = require("@casl/ability");

function defineAbilitiesFor(user) {
  const { can, cannot, build } = new AbilityBuilder(createMongoAbility);

  if (user?.role?.permissions) {
    user.role.permissions.forEach((permission) => {
      permission.actions.forEach((action) => {
        can(action, permission.module); // e.g., can('read', 'Accounts')
      });
    });
  }

  return build();
}

module.exports = { defineAbilitiesFor };
