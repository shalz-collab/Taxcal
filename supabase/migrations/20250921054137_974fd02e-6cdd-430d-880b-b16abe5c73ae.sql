-- Update auth settings to disable email confirmation requirement
UPDATE auth.config 
SET 
  enable_confirmations = false,
  email_confirm_changes = false
WHERE true;