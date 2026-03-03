// src/lib/seedRoles.ts

import Roles from "@/lib/models/Roles.model";
import StatusModel from "@/lib/models/Status.model";
import BankMasterModel from "@/lib/models/BankMaster.model";
import { bankNamesList } from "../constant/common-constant";

export async function seedRoles() {
  const roles = [
    {
      name: "ADMIN",
      code: 1,
      permissions: ["CREATE_VENDOR", "VIEW_ALL", "MANAGE_WALLET"],
    },
    {
      name: "USER",
      code: 2,
      permissions: ["VIEW_KYC", "USE_SERVICES"],
    },
  ];

  for (const role of roles) {
    const exists = await Roles.findOne({ name: role.name });

    if (!exists) {
      await Roles.create(role);
      console.log(`✅ Role created: ${role.name}`);
    }
  }
}

export async function seedStatus() {
  const statuses = ["ACTIVE", "INACTIVE"];

  for (const name of statuses) {
    await StatusModel.updateOne({ name }, { name }, { upsert: true });
  }
}

export async function seedBankMaster() {
  for (const bank of bankNamesList) {
    const exists = await BankMasterModel.findOne({ bankCode: bank.bankCode });

    if (!exists) {
      await BankMasterModel.create(bank);
    }
  }
  console.log(`✅ bankNamesList created`);
}
