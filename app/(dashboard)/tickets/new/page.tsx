import { PageHeader } from '@/components/page-header';
import { NewTicketForm } from '../_lib/_components/new-ticket-form';

export default function NewTicketPage() {
  return (
    <div className="max-w-xl">
      <PageHeader title="Submit Ticket" description="Report an IT issue" />
      <NewTicketForm />
    </div>
  );
}
