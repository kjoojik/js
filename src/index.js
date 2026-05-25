#!/usr/bin/env node

import { formatProposal, pickProposal } from "./proposals.js";

const proposal = pickProposal();

console.log(formatProposal(proposal));
