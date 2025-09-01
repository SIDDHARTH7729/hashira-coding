const fs = require('fs');

// Function to convert a number from any base to decimal using BigInt for precision
function baseToDecimal(value, base) {
    let result = BigInt(0);
    const digits = "0123456789abcdefghijklmnopqrstuvwxyz";
    const baseBig = BigInt(base);
    
    for (let i = 0; i < value.length; i++) {
        const digit = digits.indexOf(value[i].toLowerCase());
        if (digit >= base) {
            throw new Error(`Invalid digit '${value[i]}' for base ${base}`);
        }
        result = result * baseBig + BigInt(digit);
    }
    
    return result;
}

// Function to perform Lagrange interpolation with BigInt precision
function lagrangeInterpolation(points, k) {
    // We only need the first k points
    const selectedPoints = points.slice(0, k);
    
    // Calculate the constant term (secret) using Lagrange interpolation
    let secret = BigInt(0);
    
    for (let i = 0; i < selectedPoints.length; i++) {
        const xi = BigInt(selectedPoints[i].x);
        const yi = selectedPoints[i].y; // Already BigInt from baseToDecimal
        
        let numerator = BigInt(1);
        let denominator = BigInt(1);
        
        for (let j = 0; j < selectedPoints.length; j++) {
            if (i !== j) {
                const xj = BigInt(selectedPoints[j].x);
                numerator *= (BigInt(0) - xj);  // We want f(0)
                denominator *= (xi - xj);
            }
        }
        
        // For integer division, we need to ensure exact division
        const term = yi * numerator / denominator;
        secret += term;
        
        console.log(`Term ${i+1}: yi=${yi}, numerator=${numerator}, denominator=${denominator}, contribution=${term}`);
    }
    
    return secret;
}

// Main function to solve the secret sharing problem
function shamirSecretSharing(testCase) {
    const n = testCase.keys.n;
    const k = testCase.keys.k;
    
    console.log(`n = ${n}, k = ${k}`);
    
    // Extract and convert all points
    const points = [];
    
    for (let i = 1; i <= n; i++) {
        if (testCase[i.toString()]) {
            const point = testCase[i.toString()];
            const base = parseInt(point.base);
            const value = point.value;
            
            // Convert the value from given base to decimal
            const decimalValue = baseToDecimal(value, base);
            
            points.push({
                x: i,
                y: decimalValue
            });
            
            console.log(`Point ${i}: base ${base}, value "${value}" -> decimal ${decimalValue}`);
        }
    }
    
    // Use Lagrange interpolation to find the secret (constant term)
    const secret = lagrangeInterpolation(points, k);
    
    console.log(`Secret (constant term): ${secret}`);
    return secret;
}

// Test with the provided sample
const sampleTestCase = {
    "keys": {
        "n": 4,
        "k": 3
    },
    "1": {
        "base": "10",
        "value": "4"
    },
    "2": {
        "base": "2",
        "value": "111"
    },
    "3": {
        "base": "10",
        "value": "12"
    },
    "6": {
        "base": "4",
        "value": "213"
    }
};

console.log("=== Sample Test Case ===");
const result1 = shamirSecretSharing(sampleTestCase);

console.log("\n=== Complex Test Case ===");
// Test with the larger example
const complexTestCase = {
    "keys": {
        "n": 10,
        "k": 7
    },
    "1": {
        "base": "6",
        "value": "13444211440455345511"
    },
    "2": {
        "base": "15",
        "value": "aed7015a346d635"
    },
    "3": {
        "base": "15",
        "value": "6aeeb69631c227c"
    },
    "4": {
        "base": "16",
        "value": "e1b5e05623d881f"
    },
    "5": {
        "base": "8",
        "value": "316034514573652620673"
    },
    "6": {
        "base": "3",
        "value": "2122212201122002221120200210011020220200"
    },
    "7": {
        "base": "3",
        "value": "20120221122211000100210021102001201112121"
    },
    "8": {
        "base": "6",
        "value": "20220554335330240002224253"
    },
    "9": {
        "base": "12",
        "value": "45153788322a1255483"
    },
    "10": {
        "base": "7",
        "value": "1101613130313526312514143"
    }
};

const result2 = shamirSecretSharing(complexTestCase);

// Function to read JSON from file and solve
function solveFromFile(filename) {
    try {
        const data = fs.readFileSync(filename, 'utf8');
        const testCase = JSON.parse(data);
        console.log(`\n=== Solving ${filename} ===`);
        return shamirSecretSharing(testCase);
    } catch (error) {
        console.error(`Error reading ${filename}:`, error.message);
        return null;
    }
}

// Export functions for use as module
module.exports = {
    shamirSecretSharing,
    solveFromFile,
    baseToDecimal,
    lagrangeInterpolation
};
