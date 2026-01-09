const fs = require('fs');
const path = require('path');
const solc = require('solc');

async function compile() {
    console.log("🛠️ Compiling BondingCurve.sol...");

    const contractPath = path.join(__dirname, 'chain/contracts/BondingCurve.sol');
    const source = fs.readFileSync(contractPath, 'utf8');

    const input = {
        language: 'Solidity',
        sources: {
            'BondingCurve.sol': {
                content: source
            }
        },
        settings: {
            outputSelection: {
                '*': {
                    '*': ['abi', 'evm.bytecode']
                }
            },
            optimizer: {
                enabled: true,
                runs: 200
            }
        }
    };

    const output = JSON.parse(solc.compile(JSON.stringify(input)));

    if (output.errors) {
        output.errors.forEach(err => {
            console.error(err.formattedMessage);
        });
        if (output.errors.some(err => err.severity === 'error')) {
            process.exit(1);
        }
    }

    const contract = output.contracts['BondingCurve.sol']['BondingCurve'];
    const artifact = {
        abi: contract.abi,
        bytecode: contract.evm.bytecode.object
    };

    const artifactPath = path.join(__dirname, 'chain/BondingCurveArtifact.json');
    fs.writeFileSync(artifactPath, JSON.stringify(artifact, null, 2));

    console.log(`✅ Compilation successful! Artifact saved to: ${artifactPath}`);
}

compile().catch(console.error);
