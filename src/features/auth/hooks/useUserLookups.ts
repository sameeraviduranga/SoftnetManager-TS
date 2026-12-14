import { useEffect, useState } from 'react';
import * as userService from '@/features/auth/services/userService';
import type { UserLookupDataDto } from '../types/userApi.types';

//type LookUpData = Awaited<ReturnType<typeof userService.getUserFormLookUpData>>['Data'];

const useUserLookups = () => {
  const [salutations, setSalutations] = useState<UserLookupDataDto['Salutations']>([]);
  const [genders, setGenders] = useState<UserLookupDataDto['Genders']>([]);
  const [maritialStatus, setMaritialStatus] = useState<UserLookupDataDto['MaritialStatus']>([]);
  const [branches, setBranches] = useState<UserLookupDataDto['Branches']>([]);
  const [designations, setDesignations] = useState<UserLookupDataDto['Designations']>([]);
  const [roles, setRoles] = useState<UserLookupDataDto['Roles']>([]);
  const [isloading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const loadLookUps = async () => {
    try {
      setIsLoading(true);

      const data = await userService.getUserFormLookUpData();

      setSalutations(data.Data!.Salutations);
      setGenders(data.Data!.Genders);
      setMaritialStatus(data.Data!.MaritialStatus);
      setBranches(data.Data!.Branches);
      setDesignations(data.Data!.Designations);
      setRoles(data.Data!.Roles);
    } catch (err: unknown) {
      console.error('Error loading user form lookups:', err);
      setError('Failed to load user form data.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadLookUps();
  }, []);

  return {
    salutations,
    genders,
    maritialStatus,
    branches,
    designations,
    roles,
    isloading,
    error,
  };
};

export default useUserLookups;
