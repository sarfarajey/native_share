import { LightningElement, api, wire } from 'lwc';
import { NavigationMixin } from 'lightning/navigation';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';
import { getRecord, getFieldValue } from 'lightning/uiRecordApi';

// Example for Opportunity; change to your object as needed (e.g., Account.Name)
import NAME_FIELD from '@salesforce/schema/Opportunity.Name';

export default class RecordSharer extends NavigationMixin(LightningElement) {
  @api recordId;
  @api objectApiName;

  @wire(getRecord, { recordId: '$recordId', fields: [NAME_FIELD] })
  record;

  get recordName() {
    return getFieldValue(this.record?.data, NAME_FIELD) || this.recordId;
  }

  get isShareAvailable() {
    return typeof navigator !== 'undefined' && !!navigator.share;
  }

  async handleShareClick() {
    this[NavigationMixin.GenerateUrl]({
      type: 'standard__recordPage',
      attributes: { recordId: this.recordId, actionName: 'view' }
    }).then((url) => this.invokeShare(url));
  }

  async invokeShare(recordUrl) {
    try {
      await navigator.share({
        title: `Salesforce Record: ${this.recordName}`,
        text: `Check out this record: ${this.recordName}`,
        url: recordUrl
      });
      this.showToast('Success', 'Share dialog opened successfully.', 'success');
    } catch (error) {
      if (error?.name !== 'AbortError') {
        this.showToast('Error', `Could not share: ${error.message}`, 'error');
      }
    }
  }

  showToast(title, message, variant) {
    this.dispatchEvent(new ShowToastEvent({ title, message, variant }));
  }
}
