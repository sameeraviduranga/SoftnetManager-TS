import { useRef, useState } from 'react';
import * as userService from '@/features/auth/services/userService';

interface AvailabilityStatus {
  checking: boolean;
  error: string;
  available: boolean | null;
}
function useUserAvailability() {
  const [emailStatus, setEmailStatus] = useState<AvailabilityStatus>({
    checking: false,
    error: '',
    available: null,
  });

  const [nicStatus, setNicStatus] = useState<AvailabilityStatus>({
    checking: false,
    error: '',
    available: null,
  });

  const emailRequestId = useRef<number>(0);
  const nicRequestId = useRef<number>(0);

  const resetEmailStatus = (): void => {
    emailRequestId.current++;
    setEmailStatus({
      checking: false,
      error: '',
      available: null,
    });
  };

  const resetNicStatus = (): void => {
    nicRequestId.current++;
    setNicStatus({
      checking: false,
      error: '',
      available: null,
    });
  };

  //check email
  const checkEmail = async (email: string): Promise<void> => {
    const requestId = ++emailRequestId.current;

    setEmailStatus({
      checking: false,
      error: '',
      available: null,
    });

    const normalizedEmail = email.trim();

    if (!normalizedEmail) return;

    const emailFormatValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail);

    if (!emailFormatValid) return;

    setEmailStatus({
      checking: true,
      error: '',
      available: null,
    });

    try {
      const response = await userService.checkEmailAvailibility(normalizedEmail);

      if (requestId !== emailRequestId.current) return;

      if (response?.IsSuccess !== true) {
        setEmailStatus({
          checking: false,
          error: 'Unable to verify email availability.',
          available: null,
        });
        return;
      }

      const available = response.Data?.IsAvailable;

      if (typeof available !== 'boolean') {
        setEmailStatus({
          checking: false,
          error: 'Unable to verify email availability.',
          available: null,
        });
        return;
      }

      setEmailStatus({
        checking: false,
        error: available ? '' : 'Email has already been registered.',
        available,
      });
      return;
    } catch (e: unknown) {
      if (requestId !== emailRequestId.current) return;
      setEmailStatus({
        checking: false,
        error: 'Unable to verify email availability.',
        available: null,
      });
    }
  };

  //check NIC
  const checkNic = async (nic: string): Promise<void> => {
    const requestId = ++nicRequestId.current;

    setNicStatus({
      checking: false,
      error: '',
      available: null,
    });

    const normalizedNic = nic.trim();

    if (!normalizedNic) return;

    setNicStatus({
      checking: true,
      error: '',
      available: null,
    });

    try {
      const response = await userService.checkNicAvailablility(normalizedNic);

      if (requestId !== nicRequestId.current) return;

      if (response?.IsSuccess !== true) {
        setNicStatus({
          checking: false,
          error: 'Unable to verify Nic availability.',
          available: null,
        });
        return;
      }

      const available = response.Data?.IsAvailable;

      if (typeof available !== 'boolean') {
        setNicStatus({
          checking: false,
          error: 'Unable to verify Nic availability.',
          available: null,
        });
        return;
      }

      setNicStatus({
        checking: false,
        error: available ? '' : 'NIC has already been registered.',
        available,
      });
      return;
    } catch (e: unknown) {
      if (requestId !== nicRequestId.current) return;
      setNicStatus({
        checking: false,
        error: 'Unable to verify Nic availability.',
        available: null,
      });
    }
  };

  return {
    emailStatus,
    nicStatus,
    checkEmail,
    checkNic,
    resetEmailStatus,
    resetNicStatus,
  };
}

export default useUserAvailability;
