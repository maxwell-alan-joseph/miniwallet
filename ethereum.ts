import { generateMnemonic, mnemonicToSeedSync } from "bip39";
import { BIP32Factory } from "bip32";
import * as ecc from "tiny-secp256k1";
import { Wallet } from "ethers";

const bip32 = BIP32Factory(ecc);


const mnemonic = generateMnemonic();
console.log(mnemonic);
const seed = mnemonicToSeedSync(mnemonic);

const basePath = "m/44'/60'/0'/0";

console.log("Mnemonic:", mnemonic);

for (let i = 0; i < 4; i++) {
    const fullPath = `${basePath}/${i}`;
    const node = bip32.fromSeed(seed).derivePath(fullPath);

    // Create wallet from derived private key
    const wallet = new Wallet(node.privateKey!.toString('hex'));

    console.log(`${i}: Address -> ${wallet.address}`);
}
