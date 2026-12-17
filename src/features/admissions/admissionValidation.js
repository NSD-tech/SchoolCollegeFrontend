export function validateAdmissionForm(values) {
  const errors = {};
  if (!values.studentName.trim()) errors.studentName = 'Student name is required.';
  if (!values.parentName.trim()) errors.parentName = 'Parent/guardian name is required.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email = 'Enter a valid email address.';
  if (!values.mobile.trim()) errors.mobile = 'Mobile number is required.';
  if (!values.course.trim()) errors.course = 'Class or course is required.';
  if (!values.consent) errors.consent = 'Please provide consent to be contacted.';
  return errors;
}
