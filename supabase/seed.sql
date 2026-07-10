-- ============================================================
-- TicketPilot — Seed Data (15 realistic tickets)
-- Run AFTER 001_initial_schema.sql
-- ============================================================

-- Admin user
INSERT INTO public.users (name, email, role) VALUES
  ('Alex Morgan', 'admin@ticketpilot.com', 'admin')
ON CONFLICT (email) DO NOTHING;

-- Tickets
INSERT INTO public.tickets
  (customer_name, customer_email, subject, message, category, urgency, sentiment, language, summary, ai_response, status, retry_count, error_message, sent_at, assigned_to)
VALUES

('Sarah Johnson','sarah.johnson@example.com',
 'Unable to access my account after password reset',
 'Hello, I recently reset my password but now I cannot log in at all. The reset email link expired before I could use it. I''ve tried resetting again multiple times but the same thing keeps happening. This is very frustrating as I have urgent work that depends on accessing my account today.',
 'account','high','frustrated','en',
 'Customer is locked out of account after multiple failed password reset attempts. Reset links expire before use.',
 'Dear Sarah, I sincerely apologize for the inconvenience. I''ve manually reset your account and sent a fresh secure login link that will remain valid for 24 hours. If you continue to face issues, please reply and I''ll escalate immediately.',
 'sent',0,NULL,NOW() - INTERVAL '1 day 14 hours 38 minutes','Alex Morgan'),

('Marcus Chen','m.chen@techcorp.io',
 'Incorrect charge on last invoice — $299 overcharge',
 'Hi team, I was charged $299 more than my agreed monthly plan of $199. My invoice shows $498 but our contract clearly states $199/month. Please review immediately.',
 'billing','high','negative','en',
 'Customer overcharged $299 on latest invoice. Actual plan $199/month but billed $498.',
 'Dear Marcus, I can clearly see the billing discrepancy. A full refund of $299 will be processed within 3-5 business days.',
 'awaiting_review',0,NULL,NULL,NULL),

('Priya Patel','priya@devstudio.com',
 'API integration returns 500 on all POST requests',
 'Our integration with your API has been broken since yesterday. Every POST request to /api/v2/orders is returning a 500 Internal Server Error. GET requests work fine. This is blocking our production release.',
 'technical','high','frustrated','en',
 'POST requests to /api/v2/orders returning 500 since yesterday. GET requests unaffected. Production release blocked.',
 'Dear Priya, I''ve identified an issue on our end with the v2 orders endpoint. As a workaround, use /api/v1/orders — payload format is identical. A hotfix is being deployed now.',
 'failed',3,'Email delivery failed: recipient mailbox full after 3 attempts',NULL,NULL),

('David Williams','d.williams@company.com',
 'How do I export my data to CSV?',
 'Hi! I''ve been trying to export my customer data to CSV for our quarterly report but I can''t find the export option anywhere. Could you point me in the right direction?',
 'general','low','neutral','en',
 'Customer unable to locate CSV export feature. Checked Settings and Reports sections.',
 'Hi David! The CSV export is under Reports → Data Export → Custom Export. Select Customer Data, choose your date range, and click Export as CSV.',
 'sent',0,NULL,NOW() - INTERVAL '1 day 12 hours',NULL),

('Emma Rodriguez','emma.r@mailbox.com',
 'Requesting refund for unused subscription months',
 'Hello, I cancelled my subscription last month but was still charged for 2 months after cancellation. I have the cancellation confirmation dated March 15th but was charged in April and May. Total: $398.',
 'refund','medium','neutral','en',
 'Customer charged 2 months ($398) after confirmed cancellation on March 15th.',
 'Dear Emma, I''ve confirmed your cancellation was received on March 15th. A full refund of $398 has been initiated and will appear within 5-7 business days.',
 'awaiting_review',0,NULL,NULL,NULL),

('James O''Brien','jobrien@enterprise.co',
 'Dashboard charts not rendering on Safari 17',
 'The analytics charts on the main dashboard are completely blank when viewed in Safari 17.2. The charts load fine in Chrome and Firefox. Approximately 40% of our team uses Safari.',
 'technical','medium','neutral','en',
 'Dashboard charts blank in Safari 17.2 only. Chrome and Firefox unaffected. Impacts 40% of team.',
 'Dear James, We''ve confirmed this is a Safari 17 compatibility issue. The fix will be in tonight''s deployment. In the meantime, use the Table View toggle above each chart.',
 'sent',0,NULL,NOW() - INTERVAL '14 hours 30 minutes',NULL),

('Fatima Al-Hassan','fatima@startup.io',
 'Need to add 5 more team members to our plan',
 'Hi, we''re growing fast and need to add 5 more seats to our current Business plan. We have 10 seats and need 15. What''s the pricing and can we be billed pro-rata?',
 'billing','medium','positive','en',
 'Customer wants to upgrade from 10 to 15 seats on Business plan. Requesting pro-rata billing.',
 'Dear Fatima, Adding 5 seats at $29/month each brings your total to $435/month. You''ll be charged pro-rata for this month. I''ve sent an upgrade link to your admin email.',
 'failed',2,'AI classification confidence score below threshold (0.43). Manual review required.',NULL,NULL),

('Tom Nakamura','t.nakamura@corp.jp',
 'Two-factor authentication not sending SMS codes',
 'I set up 2FA with my phone number but I''m not receiving the SMS codes. I''ve waited several minutes and tried multiple times. Without 2FA I can''t log in at all. I have a board meeting in 2 hours.',
 'account','high','frustrated','en',
 '2FA SMS codes not delivered to Japanese phone number. Customer locked out with board meeting in 2 hours.',
 'Dear Tom, I''ve temporarily bypassed 2FA and sent a one-time login link valid for 2 hours. Please switch to an authenticator app in Settings → Security → 2FA.',
 'awaiting_review',0,NULL,NULL,NULL),

('Camille Dubois','c.dubois@agence.fr',
 'Les temps de chargement sont très lents depuis hier',
 'Bonjour, depuis hier matin, notre tableau de bord met plus de 30 secondes à charger. Avant c''était instantané. Nous avons une équipe de 20 personnes qui utilisent la plateforme quotidiennement.',
 'technical','medium','negative','fr',
 'Dashboard load times increased from instant to 30+ seconds since yesterday. Affects team of 20.',
 'Bonjour Camille, Nous avons identifié une dégradation sur nos serveurs européens. Notre équipe travaille à la résolution. ETA: 2 heures.',
 'processing',0,NULL,NULL,NULL),

('Alex Turner','alex@designco.io',
 'Feature request: dark mode for the dashboard',
 'Hey! Love the product. One thing that would make my life easier is a dark mode option. I work late evenings and the bright white UI is tough on the eyes.',
 'general','low','positive','en',
 'Customer requesting dark mode. Explicitly acknowledges low priority. Positive sentiment.',
 'Hey Alex! Dark mode is on our Q3 roadmap and we expect to ship it in August. I''ll make sure you''re notified the moment it launches!',
 'ready_to_send',0,NULL,NULL,NULL),

('Yusuf Al-Rashidi','y.rashidi@global.ae',
 'خطأ في استيراد البيانات من ملف Excel',
 'مرحباً، أواجه مشكلة في استيراد بيانات العملاء من ملف Excel. تظهر رسالة خطأ Invalid column mapping عند محاولة الاستيراد. الملف يحتوي على 5000 سجل.',
 'technical','high','negative','ar',
 'Customer unable to import 5000-row Excel file. Error: Invalid column mapping. Critical for current project.',
 'عزيزي يوسف، المشكلة تحدث عندما لا تتطابق أسماء الأعمدة. يرجى التأكد من أن الصف الأول يحتوي على: الاسم, البريد_الإلكتروني, الهاتف.',
 'retrying',1,'SMTP timeout on first attempt. Retrying with backup mail provider.',NULL,NULL),

('Sophie Martin','s.martin@corp.eu',
 'GDPR data export request for user account',
 'Hello, under GDPR Article 20 I am requesting a complete export of all personal data you hold about me in a machine-readable format within the 30-day legal deadline.',
 'account','medium','neutral','en',
 'Formal GDPR Article 20 data portability request. 30-day deadline applies.',
 'Dear Sophie, I confirm receipt of your GDPR request today. We will fulfill this within 7 business days by sending an encrypted ZIP to your email.',
 'sent',0,NULL,NOW() - INTERVAL '6 hours','Alex Morgan'),

('Carlos Mendez','carlos@agency.es',
 '¿Cómo integrar la plataforma con Slack?',
 'Hola, estoy intentando configurar la integración con Slack para recibir notificaciones en tiempo real. He encontrado la opción en configuración pero no entiendo cómo obtener el Webhook URL.',
 'technical','low','neutral','es',
 'Customer needs help configuring Slack webhook integration. Confused about webhook URL setup.',
 '¡Hola Carlos! Aquí los pasos: 1) En Slack, ve a Apps y busca Incoming WebHooks. 2) Selecciona el canal. 3) Copia la URL. 4) Pégala en Configuración → Integraciones → Slack.',
 'sent',0,NULL,NOW() - INTERVAL '4 hours',NULL),

('Rachel Kim','r.kim@techfirm.com',
 'Questions about password policy and expiry settings',
 'Hi, our IT security team is asking about your password policy: minimum length, expiry period, and custom policy enforcement. We need this for our SOC 2 compliance report.',
 'general','low','neutral','en',
 'IT security requesting password policy details for SOC 2 compliance documentation.',
 'Hi Rachel, Our password policy: min 12 chars with uppercase, lowercase, number, and special char. No default expiry. Enterprise plan includes custom requirements. Attaching our Security Whitepaper.',
 'sent',0,NULL,NOW() - INTERVAL '2 hours',NULL),

('Noah Fisher','n.fisher@ecommerce.net',
 'Bulk email campaign not delivered — 12,000 recipients',
 'This is extremely urgent. We launched a promotional campaign at 9 AM targeting 12,000 subscribers but none of the emails have been delivered. It''s been 4 hours. Campaign expires at midnight.',
 'technical','high','frustrated','en',
 '12,000 email campaign undelivered after 4 hours. Stuck in Queued status. Promotion expires midnight. Major revenue impact.',
 'Dear Noah, I''ve identified the issue: your sending domain was flagged by spam prevention. I''ve whitelisted your domain and triggered the queue. Emails should start in 15-20 minutes.',
 'failed',3,'Domain flagged by spam prevention system. Max retries exceeded. Manual intervention required.',NULL,NULL);

-- Sample ticket events
INSERT INTO public.ticket_events (ticket_id, event_type, event_description)
SELECT id, 'ticket_created', 'Ticket received from customer'
FROM public.tickets;

INSERT INTO public.ticket_events (ticket_id, event_type, event_description)
SELECT id, 'ai_classified', 'AI classification and response generated by Gemini'
FROM public.tickets
WHERE status NOT IN ('processing');

INSERT INTO public.ticket_events (ticket_id, event_type, event_description)
SELECT id, 'email_sent', 'AI response delivered to customer'
FROM public.tickets
WHERE status = 'sent';
