import { FinancialRelationship, FinancialGraph, GraphNode, GraphEdge } from '../types';

export function buildFinancialGraph(
  personName: string,
  relationships: FinancialRelationship[]
): FinancialGraph {
  const nodes: GraphNode[] = [];
  const edges: GraphEdge[] = [];

  // Central Root Node: The Person
  const personNodeId = 'node_person_root';
  nodes.push({
    id: personNodeId,
    label: personName,
    sublabel: 'Primary Account Holder',
    type: 'person',
    color: '#0f172a', // Deep Navy
  });

  // Track unique nominees to create nominee nodes
  const nomineeMap = new Map<string, string>(); // nomineeName -> nomineeNodeId

  relationships.forEach((rel) => {
    const relNodeId = `node_${rel.id}`;
    let color = '#3b82f6'; // default blue

    if (rel.category === 'bank') color = '#2563eb'; // blue
    else if (rel.category === 'insurance') color = '#10b981'; // emerald
    else if (rel.category === 'investment') color = '#8b5cf6'; // purple
    else if (rel.category === 'loan') color = '#ef4444'; // red (liability)
    else if (rel.category === 'recurring') color = '#f59e0b'; // amber

    // Add Relationship Node
    nodes.push({
      id: relNodeId,
      label: rel.institution,
      sublabel: rel.productName,
      type: rel.category,
      color,
      data: {
        value: rel.valueOrBalance || rel.liabilityAmount,
        accountMasked: rel.accountNumberMasked,
        status: rel.status,
        confidence: rel.confidence,
      },
    });

    // Edge from Person to Relationship
    let edgeLabel = 'OWNS';
    let edgeType: GraphEdge['type'] = 'OWNS';

    if (rel.category === 'insurance') {
      edgeLabel = 'INSURED BY';
      edgeType = 'HAS';
    } else if (rel.category === 'loan') {
      edgeLabel = 'OWES';
      edgeType = 'OWES';
    } else if (rel.category === 'recurring') {
      edgeLabel = 'COMMITTED TO';
      edgeType = 'DEBITS';
    }

    edges.push({
      id: `edge_${personNodeId}_${relNodeId}`,
      source: personNodeId,
      target: relNodeId,
      label: edgeLabel,
      type: edgeType,
    });

    // Handle Nominee Node & Edge
    if (rel.nomineeName) {
      let nomineeNodeId = nomineeMap.get(rel.nomineeName);
      if (!nomineeNodeId) {
        nomineeNodeId = `node_nominee_${rel.nomineeName.replace(/\s+/g, '_').toLowerCase()}`;
        nomineeMap.set(rel.nomineeName, nomineeNodeId);
        nodes.push({
          id: nomineeNodeId,
          label: rel.nomineeName,
          sublabel: `Nominee (${rel.nomineeRelationship || 'Beneficiary'})`,
          type: 'nominee',
          color: '#059669', // green
        });
      }

      edges.push({
        id: `edge_${relNodeId}_${nomineeNodeId}`,
        source: relNodeId,
        target: nomineeNodeId,
        label: 'NOMINEE',
        type: 'NOMINEE',
      });
    }

    // Handle Linked Accounts (e.g. Loan EMI debits from Bank Account)
    if (rel.linkedAccountId) {
      const linkedNodeId = `node_${rel.linkedAccountId}`;
      edges.push({
        id: `edge_${relNodeId}_${linkedNodeId}`,
        source: relNodeId,
        target: linkedNodeId,
        label: rel.category === 'loan' ? 'EMI DEBIT FROM' : 'FUNDS DEBIT FROM',
        type: rel.category === 'loan' ? 'EMI' : 'FUNDS',
      });
    }
  });

  return { nodes, edges };
}

/**
 * Graph Traversal: Find what breaks or is affected if a specific bank account is frozen
 */
export function getAffectedDependencies(
  bankRelationshipId: string,
  relationships: FinancialRelationship[]
) {
  const dependentObligations = relationships.filter(
    (r) => r.linkedAccountId === bankRelationshipId
  );
  return {
    bankId: bankRelationshipId,
    affectedCount: dependentObligations.length,
    dependents: dependentObligations,
  };
}
