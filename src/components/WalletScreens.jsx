import React, { useState } from 'react';
import {
  ArrowLeft,
  Landmark,
  CheckCircle2,
  ShieldCheck,
  Lock,
  Plus,
  Wallet,
  ChevronRight,
  Smartphone,
  Info
} from 'lucide-react';

// Banks that can be linked to the SafeQR Wallet (mock list)
export const BANKS = [
  { id: 'maybank', name: 'Maybank', app: 'MAE app', color: 'bg-yellow-400 text-slate-900' },
  { id: 'cimb', name: 'CIMB Bank', app: 'CIMB OCTO app', color: 'bg-red-700 text-white' },
  { id: 'public', name: 'Public Bank', app: 'PB engage app', color: 'bg-rose-600 text-white' },
  { id: 'rhb', name: 'RHB Bank', app: 'RHB Mobile app', color: 'bg-sky-700 text-white' },
  { id: 'hongleong', name: 'Hong Leong Bank', app: 'HLB Connect app', color: 'bg-blue-900 text-white' },
  { id: 'bankislam', name: 'Bank Islam', app: 'GO by Bank Islam', color: 'bg-pink-700 text-white' }
];

export const bankById = (id) => BANKS.find(b => b.id === id) || BANKS[0];

const formatRM = (n) =>
  Number(n).toLocaleString('en-MY', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export function BankBadge({ bankId, size = 'w-9 h-9 text-xs' }) {
  const bank = bankById(bankId);
  const initials = bank.name.split(' ').map(w => w[0]).join('').slice(0, 2);
  return (
    <div className={`${size} ${bank.color} rounded-xl flex items-center justify-center font-black shrink-0 shadow-2xs`}>
      {initials}
    </div>
  );
}

function ScreenHeader({ title, subtitle, onBack }) {
  return (
    <div className="mb-4">
      <button
        onClick={onBack}
        className="flex items-center gap-1.5 text-xs text-slate-600 hover:text-slate-900 mb-3 font-semibold"
      >
        <ArrowLeft className="w-4 h-4" /> Back
      </button>
      <h2 className="text-lg font-black text-slate-900 leading-tight">{title}</h2>
      {subtitle && <p className="text-xs text-slate-500 font-medium mt-1">{subtitle}</p>}
    </div>
  );
}

function Spinner({ title, text }) {
  return (
    <div className="flex-1 flex flex-col items-center justify-center p-6 text-center bg-white">
      <div className="w-16 h-16 border-4 border-blue-200 border-t-[#16205b] rounded-full animate-spin mb-4"></div>
      <h3 className="text-lg font-bold text-slate-900 mb-1">{title}</h3>
      <p className="text-xs text-slate-500 max-w-xs font-medium">{text}</p>
    </div>
  );
}

export default function WalletScreens({
  view,
  setView,
  linkedBanks,
  pendingBankId,
  setPendingBankId,
  onConfirmLink,
  onConfirmTopUp,
  walletBalance,
  lastTopUp,
  elderlyMode
}) {
  const [topUpAmount, setTopUpAmount] = useState('50.00');
  const [sourceBankId, setSourceBankId] = useState(linkedBanks[0]?.bankId || null);

  const source = linkedBanks.find(b => b.bankId === sourceBankId) || linkedBanks[0];
  const amountNum = parseFloat(topUpAmount);
  const amountValid = !Number.isNaN(amountNum) && amountNum >= 10 && amountNum <= 5000;
  const pendingBank = pendingBankId ? bankById(pendingBankId) : null;
  const bigText = elderlyMode ? 'text-lg' : 'text-sm';

  /* -------------------------------------------------------------
     LINK BANK: STEP 1, CHOOSE BANK
     ------------------------------------------------------------- */
  if (view === 'link_select') {
    return (
      <div className={`flex-1 flex flex-col p-5 bg-white animate-in slide-in-from-right-8 duration-300 ${bigText}`}>
        <ScreenHeader
          title="Link a Bank Account"
          subtitle="Your SafeQR Wallet is filled from your own bank account. Choose your bank to start."
          onBack={() => setView(null)}
        />

        {linkedBanks.length > 0 && (
          <div className="mb-4">
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1.5">
              Already Linked
            </span>
            <div className="space-y-1.5">
              {linkedBanks.map(b => (
                <div key={b.bankId} className="flex items-center gap-3 bg-emerald-50 border border-emerald-200 p-2.5 rounded-2xl">
                  <BankBadge bankId={b.bankId} />
                  <div className="flex-1">
                    <span className="text-xs font-bold text-slate-900 block">{bankById(b.bankId).name}</span>
                    <span className="text-[10px] text-slate-500 font-mono">Savings {b.masked}</span>
                  </div>
                  <span className="text-[10px] font-bold text-emerald-700 flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Linked
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1.5">
          Choose Your Bank
        </span>
        <div className="grid grid-cols-2 gap-2">
          {BANKS.map(bank => {
            const isLinked = linkedBanks.some(b => b.bankId === bank.id);
            return (
              <button
                key={bank.id}
                disabled={isLinked}
                onClick={() => {
                  setPendingBankId(bank.id);
                  setView('link_consent');
                }}
                className="flex items-center gap-2 p-2.5 rounded-2xl border border-slate-200 bg-white hover:bg-slate-50 text-left shadow-2xs transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <BankBadge bankId={bank.id} size="w-8 h-8 text-[10px]" />
                <span className="text-xs font-bold text-slate-800 leading-tight">{bank.name}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-4 bg-blue-50/80 border border-blue-200 rounded-2xl p-3 flex items-start gap-2.5 text-[11px] text-blue-950 font-medium">
          <ShieldCheck className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" />
          <span>
            Only an account under <strong>your own name</strong> (matched to your MyKad) can be linked. This stops scammers from linking mule accounts.
          </span>
        </div>
      </div>
    );
  }

  /* -------------------------------------------------------------
     LINK BANK: STEP 2, CONSENT
     ------------------------------------------------------------- */
  if (view === 'link_consent' && pendingBank) {
    return (
      <div className={`flex-1 flex flex-col justify-between p-5 bg-white animate-in slide-in-from-right-8 duration-300 ${bigText}`}>
        <div>
          <ScreenHeader
            title={`Link ${pendingBank.name}`}
            subtitle="Check the details below before you continue."
            onBack={() => setView('link_select')}
          />

          <div className="bg-slate-50 border border-slate-200 rounded-3xl p-4 flex items-center gap-3 mb-3">
            <BankBadge bankId={pendingBank.id} size="w-12 h-12 text-sm" />
            <div>
              <span className="text-xs text-slate-500 font-medium block">Account holder (from MyKad)</span>
              <span className="text-sm font-black text-slate-900 block">AHMAD FAIZ BIN ROSLAN</span>
              <span className="text-[10px] text-emerald-700 font-bold">Name matches SafeQR ID ✅</span>
            </div>
          </div>

          <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1.5">
            SafeQR Will Be Allowed To
          </span>
          <div className="space-y-1.5 text-xs">
            {[
              'Confirm the account name matches your MyKad',
              'Move money into your SafeQR Wallet only when you tap Top Up',
              'Show the last 4 digits of your account number'
            ].map(item => (
              <div key={item} className="flex items-start gap-2 bg-white border border-slate-200 p-2.5 rounded-xl">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">{item}</span>
              </div>
            ))}
          </div>

          <div className="mt-3 bg-amber-50 border border-amber-200 rounded-2xl p-3 flex items-start gap-2.5 text-[11px] text-amber-950 font-medium">
            <Lock className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
            <span>
              You approve the link inside your <strong>{pendingBank.app}</strong>. SafeQR never asks for or keeps your online banking password.
            </span>
          </div>
        </div>

        <div className="mt-4 space-y-2">
          <button
            onClick={onConfirmLink}
            className={`w-full bg-[#16205b] hover:bg-[#1f2d7d] text-white font-bold rounded-2xl shadow-lg shadow-blue-900/20 flex items-center justify-center gap-2 active:scale-95 transition-all ${
              elderlyMode ? 'py-5 text-xl' : 'py-3.5 text-sm'
            }`}
          >
            <Smartphone className="w-4 h-4" />
            <span>Approve in {pendingBank.app}</span>
          </button>
          <button
            onClick={() => setView('link_select')}
            className="w-full text-center text-xs text-slate-500 hover:text-slate-800 py-1 font-semibold"
          >
            Choose Another Bank
          </button>
        </div>
      </div>
    );
  }

  if (view === 'link_processing' && pendingBank) {
    return (
      <Spinner
        title="Waiting for Bank Approval"
        text={`Please open your ${pendingBank.app} and tap Approve to link this account to SafeQR...`}
      />
    );
  }

  /* -------------------------------------------------------------
     LINK BANK: STEP 3, SUCCESS
     ------------------------------------------------------------- */
  if (view === 'link_success' && pendingBank) {
    const linked = linkedBanks.find(b => b.bankId === pendingBank.id);
    return (
      <div className={`flex-1 flex flex-col justify-between p-5 bg-white animate-in fade-in duration-300 ${bigText}`}>
        <div className="flex flex-col items-center text-center pt-6">
          <div className="w-20 h-20 rounded-full bg-emerald-100 flex items-center justify-center mb-4 shadow-sm ring-8 ring-emerald-50">
            <CheckCircle2 className="w-10 h-10 text-emerald-600" />
          </div>
          <h2 className={`font-black text-slate-900 ${elderlyMode ? 'text-2xl' : 'text-xl'}`}>Bank Account Linked!</h2>
          <p className="text-xs text-slate-500 font-medium mt-1 max-w-xs">
            You can now top up your SafeQR Wallet from this account.
          </p>

          <div className="w-full mt-5 bg-slate-50 border border-slate-200 rounded-3xl p-4 flex items-center gap-3 text-left">
            <BankBadge bankId={pendingBank.id} size="w-11 h-11 text-sm" />
            <div className="flex-1">
              <span className="text-sm font-black text-slate-900 block">{pendingBank.name}</span>
              <span className="text-[11px] text-slate-500 font-mono">Savings {linked?.masked}</span>
            </div>
            <span className="text-[10px] font-bold bg-emerald-600 text-white px-2 py-0.5 rounded-full">Active</span>
          </div>
        </div>

        <div className="mt-4 space-y-2">
          <button
            onClick={() => {
              setSourceBankId(pendingBank.id);
              setView('topup');
            }}
            className={`w-full bg-[#16205b] hover:bg-[#1f2d7d] text-white font-bold rounded-2xl shadow-lg shadow-blue-900/20 flex items-center justify-center gap-2 active:scale-95 transition-all ${
              elderlyMode ? 'py-5 text-xl' : 'py-3.5 text-sm'
            }`}
          >
            <Plus className="w-4 h-4" />
            <span>Top Up Now</span>
          </button>
          <button
            onClick={() => setView(null)}
            className="w-full text-center text-xs text-slate-500 hover:text-slate-800 py-1 font-semibold"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  /* -------------------------------------------------------------
     TOP UP: AMOUNT + SOURCE BANK
     ------------------------------------------------------------- */
  if (view === 'topup') {
    return (
      <div className={`flex-1 flex flex-col justify-between p-5 bg-white animate-in slide-in-from-right-8 duration-300 ${bigText}`}>
        <div>
          <ScreenHeader
            title="Top Up SafeQR Wallet"
            subtitle="Move money from your linked bank into your wallet."
            onBack={() => setView(null)}
          />

          <div className="rounded-3xl bg-gradient-to-br from-[#16205b] via-[#1a2b77] to-blue-700 text-white p-4 mb-3 shadow-md flex items-center justify-between">
            <div>
              <span className="text-[10px] text-blue-200 font-semibold uppercase tracking-wider block">Current Balance</span>
              <span className="text-xl font-black">RM {formatRM(walletBalance)}</span>
            </div>
            <Wallet className="w-7 h-7 text-blue-200" />
          </div>

          <div className="bg-slate-50 rounded-3xl p-4 border border-slate-200 shadow-xs">
            <label className="block text-xs font-bold text-slate-600 mb-1">Top Up Amount (MYR)</label>
            <div className="relative flex items-center">
              <span className="text-2xl font-black text-[#16205b] mr-2">RM</span>
              <input
                type="text"
                inputMode="decimal"
                value={topUpAmount}
                onChange={(e) => setTopUpAmount(e.target.value)}
                className={`bg-white border border-slate-300 rounded-2xl px-3 py-2 text-slate-900 font-black focus:outline-none focus:ring-2 focus:ring-[#16205b] w-full ${
                  elderlyMode ? 'text-2xl' : 'text-xl'
                }`}
              />
            </div>
            <div className="flex gap-2 mt-2.5">
              {['20.00', '50.00', '100.00', '200.00'].map(amt => (
                <button
                  key={amt}
                  onClick={() => setTopUpAmount(amt)}
                  className={`flex-1 py-1.5 px-1 rounded-xl text-xs font-bold border transition-all active:scale-95 ${
                    topUpAmount === amt
                      ? 'bg-[#16205b] text-white border-[#16205b] shadow-xs'
                      : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {parseInt(amt, 10)}
                </button>
              ))}
            </div>
            <p className={`text-[10px] mt-2 font-medium ${amountValid || !topUpAmount ? 'text-slate-500' : 'text-red-600'}`}>
              Minimum RM 10.00 • Maximum RM 5,000.00 per day
            </p>
          </div>

          <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mt-3 mb-1.5">
            Top Up From
          </span>
          {linkedBanks.length === 0 ? (
            <button
              onClick={() => setView('link_select')}
              className="w-full flex items-center justify-between p-3 rounded-2xl border border-dashed border-slate-300 bg-slate-50 text-xs font-bold text-slate-700"
            >
              <span className="flex items-center gap-2"><Landmark className="w-4 h-4" /> No bank linked yet. Link one first</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          ) : (
            <div className="space-y-1.5">
              {linkedBanks.map(b => {
                const selected = source?.bankId === b.bankId;
                return (
                  <button
                    key={b.bankId}
                    onClick={() => setSourceBankId(b.bankId)}
                    className={`w-full flex items-center gap-3 p-2.5 rounded-2xl border text-left transition-all ${
                      selected ? 'bg-blue-50 border-[#16205b] ring-1 ring-[#16205b]/30' : 'bg-white border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <BankBadge bankId={b.bankId} />
                    <div className="flex-1">
                      <span className="text-xs font-bold text-slate-900 block">{bankById(b.bankId).name}</span>
                      <span className="text-[10px] text-slate-500 font-mono">Savings {b.masked}</span>
                    </div>
                    <span className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${selected ? 'border-[#16205b]' : 'border-slate-300'}`}>
                      {selected && <span className="w-2 h-2 rounded-full bg-[#16205b]"></span>}
                    </span>
                  </button>
                );
              })}
              <button
                onClick={() => setView('link_select')}
                className="w-full text-left text-xs font-bold text-blue-700 hover:text-blue-900 px-1 py-1 flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" /> Link Another Bank
              </button>
            </div>
          )}
        </div>

        <div className="mt-4">
          <button
            disabled={!amountValid || !source}
            onClick={() => onConfirmTopUp({ amount: amountNum, bankId: source.bankId })}
            className={`w-full bg-[#16205b] hover:bg-[#1f2d7d] disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold rounded-2xl shadow-lg shadow-blue-900/20 flex items-center justify-center gap-2 active:scale-95 transition-all ${
              elderlyMode ? 'py-5 text-xl' : 'py-3.5 text-sm'
            }`}
          >
            <Lock className="w-4 h-4" />
            <span>Top Up RM {amountValid ? formatRM(amountNum) : '0.00'}</span>
          </button>
        </div>
      </div>
    );
  }

  if (view === 'topup_processing' && lastTopUp) {
    return (
      <Spinner
        title="Topping Up Your Wallet"
        text={`Moving RM ${formatRM(lastTopUp.amount)} from ${bankById(lastTopUp.bankId).name} to your SafeQR Wallet...`}
      />
    );
  }

  /* -------------------------------------------------------------
     TOP UP: SUCCESS
     ------------------------------------------------------------- */
  if (view === 'topup_success' && lastTopUp) {
    const bank = bankById(lastTopUp.bankId);
    const masked = linkedBanks.find(b => b.bankId === lastTopUp.bankId)?.masked;
    return (
      <div className={`flex-1 flex flex-col justify-between p-5 bg-white animate-in fade-in duration-300 ${bigText}`}>
        <div className="flex flex-col items-center text-center pt-6">
          <div className="w-20 h-20 rounded-full bg-emerald-100 flex items-center justify-center mb-4 shadow-sm ring-8 ring-emerald-50">
            <CheckCircle2 className="w-10 h-10 text-emerald-600" />
          </div>
          <h2 className={`font-black text-slate-900 ${elderlyMode ? 'text-2xl' : 'text-xl'}`}>Top Up Successful!</h2>
          <span className="text-3xl font-black text-emerald-600 mt-2">+RM {formatRM(lastTopUp.amount)}</span>

          <div className="w-full mt-5 bg-slate-50 border border-slate-200 rounded-3xl p-4 text-xs space-y-2 text-left">
            <div className="flex justify-between">
              <span className="text-slate-500 font-medium">From</span>
              <span className="font-bold text-slate-900">{bank.name} {masked}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500 font-medium">To</span>
              <span className="font-bold text-slate-900">SafeQR Wallet</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500 font-medium">Reference</span>
              <span className="font-bold text-slate-900 font-mono">{lastTopUp.ref}</span>
            </div>
            <div className="flex justify-between pt-2 border-t border-slate-200">
              <span className="text-slate-500 font-medium">New Balance</span>
              <span className="font-black text-[#16205b]">RM {formatRM(walletBalance)}</span>
            </div>
          </div>

          <div className="w-full mt-3 bg-blue-50/80 border border-blue-200 rounded-2xl p-3 flex items-start gap-2 text-[11px] text-blue-950 font-medium text-left">
            <Info className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" />
            <span>Your bank will also send you an SMS for this transfer. If you did not make it, call your bank at once.</span>
          </div>
        </div>

        <div className="mt-4">
          <button
            onClick={() => setView(null)}
            className={`w-full bg-[#16205b] hover:bg-[#1f2d7d] text-white font-bold rounded-2xl shadow-lg shadow-blue-900/20 flex items-center justify-center gap-2 active:scale-95 transition-all ${
              elderlyMode ? 'py-5 text-xl' : 'py-3.5 text-sm'
            }`}
          >
            <span>Done</span>
          </button>
        </div>
      </div>
    );
  }

  return null;
}
