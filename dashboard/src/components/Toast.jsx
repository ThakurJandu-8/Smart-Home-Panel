import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, AlertCircle, Info, X } from 'lucide-react';

const Toast = ({ notifications, removeNotification }) => {
  return (
    <div className="fixed bottom-8 right-8 z-[100] flex flex-col gap-3 pointer-events-none">
      <AnimatePresence>
        {notifications.map((n) => (
          <motion.div
            key={n.id}
            initial={{ opacity: 0, x: 50, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5, transition: { duration: 0.2 } }}
            className="pointer-events-auto"
          >
            <div className={`
              min-w-[320px] glass-card p-4 flex items-start gap-4 
              border-l-4 shadow-2xl backdrop-blur-3xl
              ${n.type === 'success' ? 'border-l-emerald-500' : ''}
              ${n.type === 'error' ? 'border-l-rose-500' : ''}
              ${n.type === 'info' ? 'border-l-indigo-500' : ''}
            `}>
              <div className={`mt-0.5 ${
                n.type === 'success' ? 'text-emerald-500' : 
                n.type === 'error' ? 'text-rose-500' : 'text-indigo-400'
              }`}>
                {n.type === 'success' && <CheckCircle size={20} />}
                {n.type === 'error' && <AlertCircle size={20} />}
                {n.type === 'info' && <Info size={20} />}
              </div>
              
              <div className="flex-1">
                <h4 className="text-sm font-bold text-white">{n.title}</h4>
                <p className="text-xs text-slate-500 mt-1">{n.message}</p>
              </div>

              <button 
                onClick={() => removeNotification(n.id)}
                className="text-slate-600 hover:text-white transition-colors"
              >
                <X size={16} />
              </button>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};

export default Toast;
