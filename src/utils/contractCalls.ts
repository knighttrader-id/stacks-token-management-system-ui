import { 
  AnchorMode,
  PostConditionMode,
  standardPrincipalCV,
  uintCV,
  noneCV
} from '@stacks/transactions';
import { STACKS_MAINNET, STACKS_TESTNET } from '@stacks/network';
import { openContractCall } from '@stacks/connect';
import { NETWORK_CONFIG } from '../config/constants';

const network = NETWORK_CONFIG.NETWORK === 'mainnet' ? STACKS_MAINNET : STACKS_TESTNET;

export interface TransferParams {
  amount: string;
  recipient: string;
  senderAddress: string;
}

export interface MintParams {
  amount: string;
  recipient: string;
  senderAddress: string;
}

export interface BurnParams {
  amount: string;
  senderAddress: string;
}

export interface AddMinterParams {
  minterAddress: string;
}

export const transferTokens = async ({ amount, recipient, senderAddress }: TransferParams) => {
  const functionArgs = [
    uintCV(amount),
    standardPrincipalCV(senderAddress),
    standardPrincipalCV(recipient),
    noneCV(), // memo
  ];

  const txOptions = {
    contractAddress: NETWORK_CONFIG.CONTRACT_ADDRESS,
    contractName: NETWORK_CONFIG.CONTRACT_NAME,
    functionName: 'transfer',
    functionArgs,
    senderKey: '', // This will be handled by the wallet
    validateWithAbi: true,
    network,
    anchorMode: AnchorMode.Any,
    postConditionMode: PostConditionMode.Allow,
  };

  try {
    await openContractCall({
      ...txOptions,
      onFinish: (data) => {
        console.log('Transaction submitted:', data.txId);
        return data;
      },
      onCancel: () => {
        console.log('Transaction cancelled');
      },
    });
  } catch (error) {
    console.error('Transfer failed:', error);
    throw error;
  }
};

export const mintTokens = async ({ amount, recipient }: MintParams) => {
  const functionArgs = [
    uintCV(amount),
    standardPrincipalCV(recipient),
  ];

  const txOptions = {
    contractAddress: NETWORK_CONFIG.CONTRACT_ADDRESS,
    contractName: NETWORK_CONFIG.CONTRACT_NAME,
    functionName: 'mint',
    functionArgs,
    senderKey: '', // This will be handled by the wallet
    validateWithAbi: true,
    network,
    anchorMode: AnchorMode.Any,
    postConditionMode: PostConditionMode.Allow,
  };

  try {
    await openContractCall({
      ...txOptions,
      onFinish: (data) => {
        console.log('Mint transaction submitted:', data.txId);
        return data;
      },
      onCancel: () => {
        console.log('Mint transaction cancelled');
      },
    });
  } catch (error) {
    console.error('Mint failed:', error);
    throw error;
  }
};

export const burnTokens = async ({ amount, senderAddress }: BurnParams) => {
  const functionArgs = [
    uintCV(amount),
    standardPrincipalCV(senderAddress),
  ];

  const txOptions = {
    contractAddress: NETWORK_CONFIG.CONTRACT_ADDRESS,
    contractName: NETWORK_CONFIG.CONTRACT_NAME,
    functionName: 'burn',
    functionArgs,
    senderKey: '', // This will be handled by the wallet
    validateWithAbi: true,
    network,
    anchorMode: AnchorMode.Any,
    postConditionMode: PostConditionMode.Allow,
  };

  try {
    await openContractCall({
      ...txOptions,
      onFinish: (data) => {
        console.log('Burn transaction submitted:', data.txId);
        return data;
      },
      onCancel: () => {
        console.log('Burn transaction cancelled');
      },
    });
  } catch (error) {
    console.error('Burn failed:', error);
    throw error;
  }
};

// Enhanced V3 functions
export const pauseContract = async () => {
  const txOptions = {
    contractAddress: NETWORK_CONFIG.CONTRACT_ADDRESS,
    contractName: NETWORK_CONFIG.CONTRACT_NAME,
    functionName: 'pause-contract',
    functionArgs: [],
    senderKey: '',
    validateWithAbi: true,
    network,
    anchorMode: AnchorMode.Any,
    postConditionMode: PostConditionMode.Allow,
  };

  try {
    await openContractCall({
      ...txOptions,
      onFinish: (data) => {
        console.log('Pause transaction submitted:', data.txId);
        return data;
      },
      onCancel: () => {
        console.log('Pause transaction cancelled');
      },
    });
  } catch (error) {
    console.error('Pause failed:', error);
    throw error;
  }
};

export const unpauseContract = async () => {
  const txOptions = {
    contractAddress: NETWORK_CONFIG.CONTRACT_ADDRESS,
    contractName: NETWORK_CONFIG.CONTRACT_NAME,
    functionName: 'unpause-contract',
    functionArgs: [],
    senderKey: '',
    validateWithAbi: true,
    network,
    anchorMode: AnchorMode.Any,
    postConditionMode: PostConditionMode.Allow,
  };

  try {
    await openContractCall({
      ...txOptions,
      onFinish: (data) => {
        console.log('Unpause transaction submitted:', data.txId);
        return data;
      },
      onCancel: () => {
        console.log('Unpause transaction cancelled');
      },
    });
  } catch (error) {
    console.error('Unpause failed:', error);
    throw error;
  }
};

export const addAuthorizedMinter = async ({ minterAddress }: AddMinterParams) => {
  const functionArgs = [
    standardPrincipalCV(minterAddress),
  ];

  const txOptions = {
    contractAddress: NETWORK_CONFIG.CONTRACT_ADDRESS,
    contractName: NETWORK_CONFIG.CONTRACT_NAME,
    functionName: 'add-authorized-minter',
    functionArgs,
    senderKey: '',
    validateWithAbi: true,
    network,
    anchorMode: AnchorMode.Any,
    postConditionMode: PostConditionMode.Allow,
  };

  try {
    await openContractCall({
      ...txOptions,
      onFinish: (data) => {
        console.log('Add minter transaction submitted:', data.txId);
        return data;
      },
      onCancel: () => {
        console.log('Add minter transaction cancelled');
      },
    });
  } catch (error) {
    console.error('Add minter failed:', error);
    throw error;
  }
};

export const removeAuthorizedMinter = async ({ minterAddress }: AddMinterParams) => {
  const functionArgs = [
    standardPrincipalCV(minterAddress),
  ];

  const txOptions = {
    contractAddress: NETWORK_CONFIG.CONTRACT_ADDRESS,
    contractName: NETWORK_CONFIG.CONTRACT_NAME,
    functionName: 'remove-authorized-minter',
    functionArgs,
    senderKey: '',
    validateWithAbi: true,
    network,
    anchorMode: AnchorMode.Any,
    postConditionMode: PostConditionMode.Allow,
  };

  try {
    await openContractCall({
      ...txOptions,
      onFinish: (data) => {
        console.log('Remove minter transaction submitted:', data.txId);
        return data;
      },
      onCancel: () => {
        console.log('Remove minter transaction cancelled');
      },
    });
  } catch (error) {
    console.error('Remove minter failed:', error);
    throw error;
  }
};
