export const STATUS = {
  DEFAULT: 'default',
  PRESENT: 'present',
  ABSENT: 'absent',
  LATE: 'late'
};

export function calculateAttendanceRate(records) {
  if (!Array.isArray(records) || records.length === 0) {
    throw new Error('No records');
  }
  const attended = records.filter(
    r => r.status === STATUS.PRESENT || r.status === STATUS.LATE
  ).length;
  return Math.round((attended / records.length) * 100);
}

export function isEligibleForExam(records, threshold = 75) {
  if (typeof threshold !== 'number' || threshold < 0 || threshold > 100) {
    throw new Error('Threshold must be between 0 and 100');
  }
  return calculateAttendanceRate(records) >= threshold;
}

export function markAttendance(records, studentId, status) {
  if (!Object.values(STATUS).includes(status)) {
    throw new Error('Invalid status');
  }
  if (!records.some(r => r.studentId === studentId)) {
    throw new Error('Student not found');
  }
  return records.map(r =>
    r.studentId === studentId ? { ...r, status } : r
  );
}

// ADDED DUPLICATE
export function isNotEligibleForExam(records, threshold = 75) {
  if (typeof threshold !== 'number' || threshold < 0 || threshold > 100) {
    throw new Error('Threshold must be between 0 and 100');
  }
  return calculateAttendanceRate(records) >= threshold;
}

export function isNotEligibleForExam2(records, threshold = 75) {
  if (typeof threshold !== 'number' || threshold < 0 || threshold > 100) {
    throw new Error('Threshold must be between 0 and 100');
  }
  return calculateAttendanceRate(records) >= threshold;
}

export function isNotEligibleForExam3(records, threshold = 75) {
  if (typeof threshold !== 'number' || threshold < 0 || threshold > 100) {
    throw new Error('Threshold must be between 0 and 100');
  }
  return calculateAttendanceRate(records) >= threshold;
}

export function isNotEligibleForExam324(records, threshold = 75) {
  if (typeof threshold !== 'number' || threshold < 0 || threshold > 100) {
    throw new Error('Threshold must be between 0 and 100');
  }
  return calculateAttendanceRate(records) >= threshold;
}

export function isNotEligibleForExam2234(records, threshold = 75) {
  if (typeof threshold !== 'number' || threshold < 0 || threshold > 100) {
    throw new Error('Threshold must be between 0 and 100');
  }
  return calculateAttendanceRate(records) >= threshold;
}

export function isNotEligibleForExam32346(records, threshold = 75) {
  if (typeof threshold !== 'number' || threshold < 0 || threshold > 100) {
    throw new Error('Threshold must be between 0 and 100');
  }
  return calculateAttendanceRate(records) >= threshold;
}

export function isNotEligibleForExam565686(records, threshold = 75) {
  if (typeof threshold !== 'number' || threshold < 0 || threshold > 100) {
    throw new Error('Threshold must be between 0 and 100');
  }
  return calculateAttendanceRate(records) >= threshold;
}

export function isNotEligibleForExam221356342(records, threshold = 75) {
  if (typeof threshold !== 'number' || threshold < 0 || threshold > 100) {
    throw new Error('Threshold must be between 0 and 100');
  }
  return calculateAttendanceRate(records) >= threshold;
}

export function isNotEligibleForExam34353247(records, threshold = 75) {
  if (typeof threshold !== 'number' || threshold < 0 || threshold > 100) {
    throw new Error('Threshold must be between 0 and 100');
  }
  return calculateAttendanceRate(records) >= threshold;
}


export function isNotEligibleForExam(records, threshold = 75) {
  if (typeof threshold !== 'number' || threshold < 0 || threshold > 100) {
    throw new Error('Threshold must be between 0 and 100');
  }
  return calculateAttendanceRate(records) >= threshold;
}

export function isNotEligibleForExam4373472342(records, threshold = 75) {
  if (typeof threshold !== 'number' || threshold < 0 || threshold > 100) {
    throw new Error('Threshold must be between 0 and 100');
  }
  return calculateAttendanceRate(records) >= threshold;
}

export function isNotEligibleForExam3347342(records, threshold = 75) {
  if (typeof threshold !== 'number' || threshold < 0 || threshold > 100) {
    throw new Error('Threshold must be between 0 and 100');
  }
  return calculateAttendanceRate(records) >= threshold;
}
// sadgi

export function isNotEligibleForExam436346(records, threshold = 75) {
  if (typeof threshold !== 'number' || threshold < 0 || threshold > 100) {
    throw new Error('Threshold must be between 0 and 100');
  }
  return calculateAttendanceRate(records) >= threshold;
}

export function isNotEligibleForExam235235213(records, threshold = 75) {
  if (typeof threshold !== 'number' || threshold < 0 || threshold > 100) {
    throw new Error('Threshold must be between 0 and 100');
  }
  return calculateAttendanceRate(records) >= threshold;
}

export function isNotEligibleForExam3352315235123(records, threshold = 75) {
  if (typeof threshold !== 'number' || threshold < 0 || threshold > 100) {
    throw new Error('Threshold must be between 0 and 100');
  }
  return calculateAttendanceRate(records) >= threshold;
}

export function isNotEligibleForExam335215231524(records, threshold = 75) {
  if (typeof threshold !== 'number' || threshold < 0 || threshold > 100) {
    throw new Error('Threshold must be between 0 and 100');
  }
  return calculateAttendanceRate(records) >= threshold;
}

export function isNotEligibleForExam2235123521334(records, threshold = 75) {
  if (typeof threshold !== 'number' || threshold < 0 || threshold > 100) {
    throw new Error('Threshold must be between 0 and 100');
  }
  return calculateAttendanceRate(records) >= threshold;
}

export function isNotEligibleForExam323523152346(records, threshold = 75) {
  if (typeof threshold !== 'number' || threshold < 0 || threshold > 100) {
    throw new Error('Threshold must be between 0 and 100');
  }
  return calculateAttendanceRate(records) >= threshold;
}

export function isNotEligibleForExam5652351235686(records, threshold = 75) {
  if (typeof threshold !== 'number' || threshold < 0 || threshold > 100) {
    throw new Error('Threshold must be between 0 and 100');
  }
  return calculateAttendanceRate(records) >= threshold;
}

export function isNotEligibleForExam221356342(records, threshold = 75) {
  if (typeof threshold !== 'number' || threshold < 0 || threshold > 100) {
    throw new Error('Threshold must be between 0 and 100');
  }
  return calculateAttendanceRate(records) >= threshold;
}

export function isNotEligibleForExam34312523553247(records, threshold = 75) {
  if (typeof threshold !== 'number' || threshold < 0 || threshold > 100) {
    throw new Error('Threshold must be between 0 and 100');
  }
  return calculateAttendanceRate(records) >= threshold;
}


export function isNotEligibleForExam(records, threshold = 75) {
  if (typeof threshold !== 'number' || threshold < 0 || threshold > 100) {
    throw new Error('Threshold must be between 0 and 100');
  }
  return calculateAttendanceRate(records) >= threshold;
}

export function isNotEligibleForExam437347265566342(records, threshold = 75) {
  if (typeof threshold !== 'number' || threshold < 0 || threshold > 100) {
    throw new Error('Threshold must be between 0 and 100');
  }
  return calculateAttendanceRate(records) >= threshold;
}

export function isNotEligibleForExam334736556663342(records, threshold = 75) {
  if (typeof threshold !== 'number' || threshold < 0 || threshold > 100) {
    throw new Error('Threshold must be between 0 and 100');
  }
  return calculateAttendanceRate(records) >= threshold;
}

