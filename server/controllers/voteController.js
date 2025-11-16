const User = require('../models/user');
const Nominee = require('../models/nominees');

const Web3 = require('web3');
const fs = require('fs');
const path = require('path');

// Load ABI from Voting.json
const votingJSON = JSON.parse(
  fs.readFileSync(path.join(__dirname, '../blockchain/build/contracts/Voting.json'), 'utf8')
);
const contractABI = votingJSON.abi;

// Replace with actual deployed contract address from Truffle migrate
const contractAddress = '0x7CF31ab47D34F967f208f89ED8ed4f5e8dA2a9D8';

// Connect to Ganache
const web3 = new Web3('http://127.0.0.1:7545');

// Create contract instance
const votingContract = new web3.eth.Contract(contractABI, contractAddress);

const castVote = async (req, res) => {
  const { userId, nomineeId } = req.body;

  try {
    const user = await User.findById(userId);
    if (!user) return res.status(404).send('User not found');

    const nominee = await Nominee.findById(nomineeId);
    if (!nominee) return res.status(404).send('Nominee not found');

    const role = nominee.role;

    // Prevent duplicate voting
    if (user.votedRoles && user.votedRoles.get(role)) {
      return res.status(400).send(`You have already voted for the role: ${role}`);
    }

    // Record vote in MongoDB
    user.votedRoles.set(role, nomineeId);
    await user.save();

    nominee.voteCount += 1;
    await nominee.save();

    // Record vote on blockchain
    const accounts = await web3.eth.getAccounts();
    const fromAccount = accounts[0]; // You can map userId to accounts if needed

    const tx = await votingContract.methods
      .castVote(userId, nomineeId, role)
      .send({ from: fromAccount, gas: 300000 });

    res.status(200).send(`Successfully voted for ${role} (Tx Hash: ${tx.transactionHash})`);
  } catch (error) {
    console.error('Error casting vote:', error);
    res.status(500).send('Error processing vote');
  }
};

module.exports = { castVote };
