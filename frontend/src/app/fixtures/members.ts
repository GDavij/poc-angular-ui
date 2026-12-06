/** Static, entirely fictional demo data. No real people or records. */
export interface DemoMember {
  name: string;
  email: string;
  plan: string;
  status: 'Active' | 'Suspended';
  joined: string;
}

export const DEMO_MEMBERS: readonly DemoMember[] = [
  { name: 'Alex Example', email: 'alex@example.test', plan: 'Standard', status: 'Active', joined: '2024-01-15' },
  { name: 'Blair Sample', email: 'blair@example.test', plan: 'Premium', status: 'Active', joined: '2024-03-02' },
  { name: 'Casey Demo', email: 'casey@example.test', plan: 'Standard', status: 'Suspended', joined: '2024-05-21' },
  { name: 'Drew Placeholder', email: 'drew@example.test', plan: 'Premium', status: 'Active', joined: '2024-07-09' },
  { name: 'Emery Mock', email: 'emery@example.test', plan: 'Basic', status: 'Active', joined: '2024-09-30' },
];
