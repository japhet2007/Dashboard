<template>
  <div class="container py-5 mt-3">
    <div class="page-container">
      <!-- Header -->
      <div class="page-header">
        <div>
          <h2 class="mb-2 fw-bold">
            <fa icon="bell" class="me-2" />Historique des Notifications
          </h2>
          <p class="mb-0 opacity-75">Consultez toutes les notifications de la plateforme</p>
        </div>
        <div class="d-flex gap-2">
          <button class="btn btn-light" @click="marquerToutLu">
            <fa icon="check-double" class="me-2" />Tout marquer lu
          </button>
          <button class="btn btn-danger" @click="confirmDeleteAll">
            <fa icon="trash" class="me-2" />Tout supprimer
          </button>
        </div>
      </div>

      <!-- Stats -->
      <div class="row g-3 mb-4">
        <div class="col-md-6 col-lg-3 col-12">
          <div class="stat-card">
            <div class="stat-icon bg-primary">
              <fa icon="bell" />
            </div>
            <div>
              <h3 class="mb-0">{{ notifications.length }}</h3>
              <p class="mb-0 text-muted">Total</p>
            </div>
          </div>
        </div>
        <div class="col-md-6 col-lg-3 col-12">
          <div class="stat-card">
            <div class="stat-icon bg-warning">
              <fa icon="envelope" />
            </div>
            <div>
              <h3 class="mb-0">{{ notificationsNonLues.length }}</h3>
              <p class="mb-0 text-muted">Non lues</p>
            </div>
          </div>
        </div>
        <div class="col-md-6 col-lg-3 col-12">
          <div class="stat-card">
            <div class="stat-icon bg-success">
              <fa icon="envelope-open" />
            </div>
            <div>
              <h3 class="mb-0">{{ notificationsLues.length }}</h3>
              <p class="mb-0 text-muted">Lues</p>
            </div>
          </div>
        </div>
        <div class="col-md-6 col-lg-3 col-12">
          <div class="stat-card">
            <div class="stat-icon bg-info">
              <fa icon="clock" />
            </div>
            <div>
              <h3 class="mb-0">{{ notificationsAujourdhui.length }}</h3>
              <p class="mb-0 text-muted">Aujourd'hui</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Filtres -->
      <div class="filters-section">
        <div class="row g-3 align-items-center">
          <div class="col-md-4">
            <div class="search-box">
              <!-- <fa icon="search" /> -->
              <input 
                type="text" 
                class="form-control" 
                v-model="searchQuery"
                placeholder="Rechercher une notification..."
              >
            </div>
          </div>
          <div class="col-md-3">
            <select class="form-select" v-model="filterType">
              <option value="">Tous les types</option>
              <option value="info">Information</option>
              <option value="success">Succès</option>
              <option value="warning">Avertissement</option>
              <option value="error">Erreur</option>
            </select>
          </div>
          <div class="col-md-3">
            <select class="form-select" v-model="filterPeriode">
              <option value="">Toutes les périodes</option>
              <option value="today">Aujourd'hui</option>
              <option value="week">Cette semaine</option>
              <option value="month">Ce mois</option>
            </select>
          </div>
          <div class="col-md-2">
            <select class="form-select" v-model="sortBy">
              <option value="recent">Plus récentes</option>
              <option value="oldest">Plus anciennes</option>
            </select>
          </div>
        </div>
      </div>

      <!-- Tabs -->
      <div class="tabs-container">
        <button 
          class="tab-btn" 
          :class="{ active: activeTab === 'all' }"
          @click="activeTab = 'all'"
        >
          <fa icon="list" class="me-2" />
          Toutes ({{ filteredNotifications.length }})
        </button>
        <button 
          class="tab-btn" 
          :class="{ active: activeTab === 'unread' }"
          @click="activeTab = 'unread'"
        >
          <fa icon="envelope" class="me-2" />
          Non lues ({{ filteredNotificationsNonLues.length }})
        </button>
        <button 
          class="tab-btn" 
          :class="{ active: activeTab === 'read' }"
          @click="activeTab = 'read'"
        >
          <fa icon="envelope-open" class="me-2" />
          Lues ({{ filteredNotificationsLues.length }})
        </button>
      </div>

      <!-- Liste des notifications -->
      <div class="notifications-list">
        <div v-if="displayedNotifications.length === 0" class="text-center py-5">
          <fa icon="inbox" style="font-size: 4rem; color: #cbd5e1;" />
          <p class="mt-3 text-muted">Aucune notification trouvée</p>
        </div>

        <div v-else>
          <div 
            v-for="notification in displayedNotifications" 
            :key="notification.id"
            class="notification-card"
            :class="{ 
              'unread': !notification.lu,
              [`type-${notification.type}`]: true
            }"
            @click="marquerCommeLu(notification)"
          >
            <div class="notification-icon" :class="`bg-${getTypeColor(notification.type)}`">
              <fa :icon="getTypeIcon(notification.type)" />
            </div>
            
            <div class="notification-content">
              <div class="d-flex justify-content-between align-items-start mb-2">
                <h5 class="mb-0">{{ notification.titre }}</h5>
                <div class="d-flex gap-2 align-items-center">
                  <span class="badge" :class="`badge-${notification.type}`">
                    {{ getTypeLabel(notification.type) }}
                  </span>
                  <span v-if="!notification.lu" class="unread-badge">
                    <fa icon="circle" />
                  </span>
                </div>
              </div>
              
              <p class="notification-message mb-2">{{ notification.message }}</p>
              
              <div class="notification-meta">
                <span>
                  <fa icon="user" class="me-1" />
                  {{ notification.destinataire }}
                </span>
                <span>
                  <fa icon="clock" class="me-1" />
                  {{ formatDate(notification.date) }}
                </span>
              </div>
            </div>

            <div class="notification-actions">
              <button 
                class="action-btn" 
                :class="{ 'text-primary': notification.lu }"
                @click.stop="toggleLu(notification)"
                :title="notification.lu ? 'Marquer comme non lu' : 'Marquer comme lu'"
              >
                <fa :icon="notification.lu ? 'envelope-open' : 'envelope'" />
              </button>
              <button 
                class="action-btn text-danger" 
                @click.stop="confirmDelete(notification)"
                title="Supprimer"
              >
                <fa icon="trash" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal de confirmation de suppression -->
    <div v-if="showDeleteModal" class="modal-overlay" @click="showDeleteModal = false">
      <div class="modal-content" @click.stop>
        <div class="modal-header-custom">
          <h5 class="mb-0">
            <fa icon="exclamation-triangle" class="me-2" />
            Confirmer la suppression
          </h5>
          <button class="btn-close-custom" @click="showDeleteModal = false">
            <fa icon="times" />
          </button>
        </div>
        <div class="modal-body-custom">
          <p v-if="selectedNotification">
            Êtes-vous sûr de vouloir supprimer cette notification ?
          </p>
          <p v-else>
            Êtes-vous sûr de vouloir supprimer <strong>toutes les notifications</strong> ?
          </p>
          <p class="text-danger mb-0">Cette action est irréversible.</p>
        </div>
        <div class="modal-footer-custom">
          <button class="btn btn-secondary" @click="showDeleteModal = false">Annuler</button>
          <button class="btn btn-danger" @click="executeDelete">
            <fa icon="trash" class="me-2" />Supprimer
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';

import '@/assets/css/notification.css'

const searchQuery = ref('');
const filterType = ref('');
const filterPeriode = ref('');
const sortBy = ref('recent');
const activeTab = ref('all');
const showDeleteModal = ref(false);
const selectedNotification = ref(null);

// Données exemple - Remplacez par vos données depuis l'API
const notifications = ref([
  {
    id: 1,
    titre: 'Nouvelle demande reçue',
    message: 'Une nouvelle demande d\'inscription a été soumise par Jean Dupont',
    type: 'info',
    destinataire: 'Admin',
    date: new Date(),
    lu: false
  },
  {
    id: 2,
    titre: 'Inscription validée',
    message: 'L\'inscription de Marie Martin a été validée avec succès',
    type: 'success',
    destinataire: 'Marie Martin',
    date: new Date(Date.now() - 3600000),
    lu: true
  },
  {
    id: 3,
    titre: 'Document manquant',
    message: 'Le dossier de Pierre Bernard est incomplet. Merci de fournir les documents manquants',
    type: 'warning',
    destinataire: 'Pierre Bernard',
    date: new Date(Date.now() - 7200000),
    lu: false
  },
  {
    id: 4,
    titre: 'Erreur de traitement',
    message: 'Une erreur s\'est produite lors du traitement de la demande #1234',
    type: 'error',
    destinataire: 'Support',
    date: new Date(Date.now() - 86400000),
    lu: false
  },
  {
    id: 5,
    titre: 'Mise à jour système',
    message: 'Le système sera mis à jour ce soir à 23h00. Prévoyez une indisponibilité de 30 minutes',
    type: 'info',
    destinataire: 'Tous les utilisateurs',
    date: new Date(Date.now() - 172800000),
    lu: true
  },
  {
    id: 6,
    titre: 'Paiement reçu',
    message: 'Le paiement de Sophie Dubois a été reçu et validé',
    type: 'success',
    destinataire: 'Sophie Dubois',
    date: new Date(Date.now() - 259200000),
    lu: true
  },
  {
    id: 7,
    titre: 'Délai expiré',
    message: 'Le délai de soumission pour le dossier #5678 a expiré',
    type: 'warning',
    destinataire: 'Luc Thomas',
    date: new Date(Date.now() - 345600000),
    lu: false
  },
  {
    id: 8,
    titre: 'Connexion suspecte détectée',
    message: 'Une tentative de connexion depuis une adresse IP inhabituelle a été détectée',
    type: 'error',
    destinataire: 'Sécurité',
    date: new Date(Date.now() - 432000000),
    lu: true
  }
]);

const notificationsNonLues = computed(() => 
  notifications.value.filter(n => !n.lu)
);

const notificationsLues = computed(() => 
  notifications.value.filter(n => n.lu)
);

const notificationsAujourdhui = computed(() => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return notifications.value.filter(n => n.date >= today);
});

const filteredNotifications = computed(() => {
  let result = [...notifications.value];

  // Filtre par recherche
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase();
    result = result.filter(n => 
      n.titre.toLowerCase().includes(query) ||
      n.message.toLowerCase().includes(query) ||
      n.destinataire.toLowerCase().includes(query)
    );
  }

  // Filtre par type
  if (filterType.value) {
    result = result.filter(n => n.type === filterType.value);
  }

  // Filtre par période
  if (filterPeriode.value) {
    const now = new Date();
    result = result.filter(n => {
      const notifDate = new Date(n.date);
      if (filterPeriode.value === 'today') {
        return notifDate.toDateString() === now.toDateString();
      } else if (filterPeriode.value === 'week') {
        const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
        return notifDate >= weekAgo;
      } else if (filterPeriode.value === 'month') {
        const monthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
        return notifDate >= monthAgo;
      }
      return true;
    });
  }

  // Tri
  result.sort((a, b) => {
    if (sortBy.value === 'recent') {
      return new Date(b.date) - new Date(a.date);
    } else {
      return new Date(a.date) - new Date(b.date);
    }
  });

  return result;
});

const filteredNotificationsNonLues = computed(() => 
  filteredNotifications.value.filter(n => !n.lu)
);

const filteredNotificationsLues = computed(() => 
  filteredNotifications.value.filter(n => n.lu)
);

const displayedNotifications = computed(() => {
  if (activeTab.value === 'unread') return filteredNotificationsNonLues.value;
  if (activeTab.value === 'read') return filteredNotificationsLues.value;
  return filteredNotifications.value;
});

const getTypeIcon = (type) => {
  const icons = {
    info: 'info-circle',
    success: 'check-circle',
    warning: 'exclamation-triangle',
    error: 'times-circle'
  };
  return icons[type] || 'bell';
};

const getTypeColor = (type) => {
  const colors = {
    info: 'primary',
    success: 'success',
    warning: 'warning',
    error: 'danger'
  };
  return colors[type] || 'secondary';
};

const getTypeLabel = (type) => {
  const labels = {
    info: 'Info',
    success: 'Succès',
    warning: 'Attention',
    error: 'Erreur'
  };
  return labels[type] || type;
};

const formatDate = (date) => {
  const now = new Date();
  const notifDate = new Date(date);
  const diffMs = now - notifDate;
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return 'À l\'instant';
  if (diffMins < 60) return `Il y a ${diffMins} min`;
  if (diffHours < 24) return `Il y a ${diffHours}h`;
  if (diffDays < 7) return `Il y a ${diffDays}j`;
  
  return notifDate.toLocaleDateString('fr-FR', { 
    day: '2-digit', 
    month: 'short', 
    year: 'numeric' 
  });
};

const marquerCommeLu = (notification) => {
  if (!notification.lu) {
    notification.lu = true;
  }
};

const toggleLu = (notification) => {
  notification.lu = !notification.lu;
};

const marquerToutLu = () => {
  notifications.value.forEach(n => n.lu = true);
};

const confirmDelete = (notification) => {
  selectedNotification.value = notification;
  showDeleteModal.value = true;
};

const confirmDeleteAll = () => {
  selectedNotification.value = null;
  showDeleteModal.value = true;
};

const executeDelete = () => {
  if (selectedNotification.value) {
    const index = notifications.value.findIndex(n => n.id === selectedNotification.value.id);
    if (index !== -1) {
      notifications.value.splice(index, 1);
    }
  } else {
    notifications.value.splice(0, notifications.value.length);
  }
  showDeleteModal.value = false;
  selectedNotification.value = null;
};
</script>

