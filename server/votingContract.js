const Web3 = require('web3');
const fs = require('fs');
const path = require('path');

const web3 = new Web3('http://127.0.0.1:7545'); // Ganache RPC

const contractJSON = JSON.parse(fs.readFileSync(
    path.join(__dirname, '../blockchain/build/contracts/Voting.json'),
    'utf8'
));

const contractABI = contractJSON.abi;
const contractAddress = '0x...'; // Replace with your deployed contract address from Ganache

const votingContract = new web3.eth.Contract(contractABI, contractAddress);

// Use the first Ganache account
const account = '0x...'; // Replace with Ganache account

module.exports = { votingContract, web3, account };
