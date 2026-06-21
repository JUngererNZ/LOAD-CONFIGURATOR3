// 1. External libraries
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

// 2. Types
import { CargoItem, LoadPlan } from '@/types';

// 3. Utilities
import { calculateUtilization } from '@/utils/calculators';

// 4. Components
import { Header } from '@/components/Layout/Header';
import { LoadPlanViewer } from '@/components/LoadPlan/LoadPlanViewer';

// 5. Styles
import './LoadPlanViewer.css';