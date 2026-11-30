'use client';

import * as React from 'react';
import { AppHeader } from '@/components/layout/header';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { ArrowRight, Bell, Cake, Clock, Gift, Users, AlertCircle, UserX, CalendarOff, Megaphone, ShoppingCart, Smartphone, Sparkles } from 'lucide-react';
import { CampaignDialog, CampaignType } from '@/components/campaign-dialog';

const campaignOptions = [
  {
    type: 'clientPortalLaunch',
    title: 'Novedad: Área Clientes y WhatsApp',
    description: 'Comunica el nuevo acceso privado con PIN y el número oficial de WhatsApp.',
    icon: Smartphone,
    highlight: true,
  },
  {
    type: 'confirmBooking',
    title: 'Confirmar Cita Recibida (Web)',
    description: 'Envía el mensaje de confirmación de recepción a quienes acaban de reservar online.',
    icon: Sparkles,
    highlight: true,
  },
  {
    type: 'reminders',
    title: 'Recordatorios de Citas',
    description: 'Envía recordatorios de citas futuras a tus clientes con enlace a su área privada.',
    icon: Bell,
  },
  {
    type: 'voucherPurchase',
    title: 'Agradecer Compra de Bono',
    description: 'Notifica al cliente la compra exitosa y sus sesiones disponibles.',
    icon: ShoppingCart,
  },
  {
    type: 'pendingPayments',
    title: 'Notificar Pagos Pendientes',
    description: 'Contacta a clientes con citas completadas pero no abonadas.',
    icon: AlertCircle,
  },
  {
    type: 'noShow',
    title: 'Contactar por Ausencia (No Show)',
    description: 'Envía un mensaje a clientes que no se presentaron a su cita.',
    icon: UserX,
  },
  {
    type: 'voucherStatus',
    title: 'Notificar Sesiones de Bono',
    description: 'Informa a un cliente sobre las sesiones que le quedan en su bono.',
    icon: Gift,
  },
  {
    type: 'birthdays',
    title: 'Felicitaciones de Cumpleaños',
    description: 'Envía un mensaje a los clientes que cumplen años pronto.',
    icon: Cake,
  },
  {
    type: 'inactiveClients',
    title: 'Clientes Inactivos',
    description: 'Recupera clientes que no han vuelto en un tiempo determinado.',
    icon: Clock,
  },
  {
    type: 'newClients',
    title: 'Bienvenida a Nuevos Clientes',
    description: 'Envía un mensaje de bienvenida a los clientes recién añadidos.',
    icon: Users,
  },
  {
    type: 'cancellation',
    title: 'Anulación / Modificación de Citas',
    description: 'Informa sobre cambios o cancelaciones de citas por motivos personales o de fuerza mayor.',
    icon: CalendarOff,
  },
  {
    type: 'offer',
    title: 'Campaña de Oferta',
    description: 'Envía promociones y descuentos especiales a tus clientes.',
    icon: Gift,
  },
  {
    type: 'generalMessage',
    title: 'Comunicado General',
    description: 'Envía un aviso o comunicado general por WhatsApp a tus clientes.',
    icon: Megaphone,
  },
] as const;

export default function CommunicationsPage() {
  const [selectedCampaign, setSelectedCampaign] = React.useState<CampaignType | null>(null);

  return (
    <>
      <div className="flex flex-col min-h-screen bg-background text-foreground font-body">
        <AppHeader />
        <main className="flex-1 p-4 md:p-8">
          <header className="mb-8">
            <h1 className="text-3xl font-bold font-headline text-primary">Centro de Comunicaciones</h1>
            <p className="text-muted-foreground mt-1">Selecciona una plantilla para crear tu mensaje de WhatsApp.</p>
          </header>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {campaignOptions.map((campaign) => (
              <Card
                key={campaign.type}
                className={`hover:shadow-xl hover:border-primary/50 transition-all cursor-pointer group relative overflow-hidden ${
                  'highlight' in campaign && campaign.highlight ? 'border-primary/40 bg-primary/[0.03] shadow-md' : ''
                }`}
                onClick={() => setSelectedCampaign(campaign.type)}
              >
                {'highlight' in campaign && campaign.highlight && (
                  <div className="absolute top-0 right-0 bg-primary text-primary-foreground text-[10px] font-bold px-2 py-0.5 rounded-bl flex items-center gap-1">
                    <Sparkles className="w-3 h-3" /> Novedad
                  </div>
                )}
                <CardHeader>
                  <CardTitle className="flex items-center gap-3 text-accent">
                    <campaign.icon className="h-6 w-6" />
                    {campaign.title}
                  </CardTitle>
                  <CardDescription>{campaign.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-end text-sm text-primary font-semibold group-hover:translate-x-1 transition-transform">
                    Configurar campaña <ArrowRight className="ml-2 h-4 w-4" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </main>
      </div>

      <CampaignDialog
        campaignType={selectedCampaign}
        onOpenChange={(isOpen) => {
          if (!isOpen) setSelectedCampaign(null);
        }}
      />
    </>
  );
}