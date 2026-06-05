// AppNavigator.js
// This is the top-level navigator.
// Right now it just renders AuthNavigator.
// Later (Day 3+), this will switch between Auth flow and Main app flow.

import React from 'react';
import AuthNavigator from './AuthNavigator';

const AppNavigator = () => {
  // For now, just return the auth flow
  return <AuthNavigator />;
};

export default AppNavigator;