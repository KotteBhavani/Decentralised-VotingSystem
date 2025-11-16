// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract Voting {
    struct Vote {
        string voterId;
        string nomineeId;
    }

    Vote[] public votes;

    event VoteCast(string voterId, string nomineeId);

    function castVote(string memory _voterId, string memory _nomineeId) public {
        votes.push(Vote(_voterId, _nomineeId));
        emit VoteCast(_voterId, _nomineeId);
    }

    function getVoteCount() public view returns (uint) {
        return votes.length;
    }
}
